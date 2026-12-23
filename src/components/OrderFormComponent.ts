import type { ArtisanProduct } from "../models/ArtisanProduct";
import { OrderInquiry } from "../models/OrderInquiry";
import type { OrderSeasonPolicy } from "../models/OrderSeasonPolicy";
import type { WhatsAppService } from "../services/WhatsAppService";
import { BaseComponent } from "./BaseComponent";

/**
 * Controla o formulário de encomendas e pedidos da vitrine (sem criação de conta
 * e sem dados sensíveis).
 *
 * Aplica a regra de temporada (`OrderSeasonPolicy`): encomendas personalizadas
 * apenas em Dezembro, Janeiro, Junho e Julho; nos outros meses, apenas vitrine.
 */
export class OrderFormComponent extends BaseComponent<HTMLFormElement> {
  private readonly whatsappService: WhatsAppService;
  private readonly seasonPolicy: OrderSeasonPolicy;

  private readonly feedbackEl: HTMLElement | null;
  private readonly seasonBannerEl: HTMLElement | null;
  private readonly modelNoteEl: HTMLElement | null;

  private readonly honeypotInput: HTMLInputElement | null;
  private readonly nameInput: HTMLInputElement | null;
  private readonly orderTypeSelect: HTMLSelectElement | null;
  private readonly categorySelect: HTMLSelectElement | null;
  private readonly deliverySelect: HTMLSelectElement | null;
  private readonly detailsTextarea: HTMLTextAreaElement | null;
  private lastSubmitTimestamp = 0;
  private static readonly SUBMIT_COOLDOWN_MS = 5_000;

  constructor(
    formRoot: HTMLFormElement,
    whatsappService: WhatsAppService,
    seasonPolicy: OrderSeasonPolicy
  ) {
    super(formRoot);
    this.whatsappService = whatsappService;
    this.seasonPolicy = seasonPolicy;

    this.feedbackEl = document.getElementById("formFeedback");
    this.seasonBannerEl = document.getElementById("seasonStatusBanner");
    this.modelNoteEl = document.getElementById("newModelNote");

    this.honeypotInput = formRoot.querySelector<HTMLInputElement>("#website");
    this.nameInput = formRoot.querySelector<HTMLInputElement>("#clienteNome");
    this.orderTypeSelect = formRoot.querySelector<HTMLSelectElement>("#tipoPedido");
    this.categorySelect = formRoot.querySelector<HTMLSelectElement>("#pecaCategoria");
    this.deliverySelect = formRoot.querySelector<HTMLSelectElement>("#formaEntrega");
    this.detailsTextarea = formRoot.querySelector<HTMLTextAreaElement>("#detalhesPedido");
  }

  public override render(): void {
    const status = this.seasonPolicy.getStatus();

    if (this.seasonBannerEl) {
      this.seasonBannerEl.className = `season-banner ${
        status.isOpen ? "season-banner--open" : "season-banner--closed"
      }`;
      this.seasonBannerEl.innerHTML = `
        <span class="season-banner__badge">${this.escapeHtml(status.badge)}</span>
        <div class="season-banner__copy">
          <strong>${this.escapeHtml(status.title)}</strong>
          <p>${this.escapeHtml(status.description)}</p>
        </div>
      `;
    }

    // Fora dos meses de encomenda (Fev–Mai, Ago–Nov), mantém somente peças da vitrine habilitadas
    if (this.orderTypeSelect && !status.isOpen) {
      Array.from(this.orderTypeSelect.options).forEach((opt) => {
        if (opt.dataset.requiresOpenSeason === "true") {
          opt.disabled = true;
          if (!opt.textContent?.includes("(abre em Dez/Jan e Jun/Jul)")) {
            opt.textContent = `${opt.textContent} (abre em Dez/Jan e Jun/Jul)`;
          }
        }
      });
      this.orderTypeSelect.value = "Peça da vitrine (pronta entrega)";
    }

    this.updateNewModelHint();
  }

  /**
   * Pré-preenche o formulário quando o visitante clica em "Encomendar peça parecida"
   * dentro do Lightbox.
   */
  public prefillFromProduct(product: ArtisanProduct): void {
    const isOpen = this.seasonPolicy.isCustomOrderOpen();

    if (this.orderTypeSelect) {
      this.orderTypeSelect.value = isOpen
        ? "Encomenda inspirada no acervo (igual ou em outras cores)"
        : "Peça da vitrine (pronta entrega)";
      this.updateNewModelHint();
    }

    if (this.categorySelect) {
      for (const option of Array.from(this.categorySelect.options)) {
        if (option.value.toLowerCase() === product.categoryLabel.toLowerCase()) {
          this.categorySelect.value = option.value;
          break;
        }
      }
    }

    if (this.detailsTextarea) {
      this.detailsTextarea.value = product.buildWhatsAppSummary();
      this.detailsTextarea.focus();
    }
  }

  protected override bindEvents(): void {
    this.orderTypeSelect?.addEventListener("change", () => {
      this.updateNewModelHint();
    });

    this.root.addEventListener("submit", (event) => {
      event.preventDefault();
      this.handleSubmit();
    });
  }

  private updateNewModelHint(): void {
    if (!this.modelNoteEl || !this.orderTypeSelect) return;
    const isNewModel = this.orderTypeSelect.value.toLowerCase().includes("modelo novo");
    this.modelNoteEl.hidden = !isNewModel;
  }

  private handleSubmit(): void {
    if (!this.feedbackEl) return;

    // Proteção anti-spam (honeypot): ignora silenciosamente bots
    if (this.honeypotInput && this.honeypotInput.value.trim() !== "") {
      this.root.reset();
      return;
    }

    // Proteção contra envios repetidos em rajada (cooldown de 5s)
    const now = Date.now();
    if (now - this.lastSubmitTimestamp < OrderFormComponent.SUBMIT_COOLDOWN_MS) {
      this.feedbackEl.className = "form-feedback error";
      this.feedbackEl.textContent =
        "Aguarde alguns segundos antes de enviar outra mensagem.";
      return;
    }

    const inquiry = new OrderInquiry({
      customerName: this.nameInput?.value ?? "",
      orderType: this.orderTypeSelect?.value ?? "",
      categoryLabel: this.categorySelect?.value ?? "",
      deliveryPreference: this.deliverySelect?.value ?? "",
      details: this.detailsTextarea?.value ?? "",
    });

    const validation = inquiry.validate();
    if (!validation.valid) {
      this.feedbackEl.className = "form-feedback error";
      this.feedbackEl.textContent =
        validation.errorMessage ?? "Por favor, revise os campos preenchidos.";
      return;
    }

    this.lastSubmitTimestamp = now;
    const formattedMessage = this.whatsappService.buildOrderMessage(inquiry);
    const waUrl = this.whatsappService.buildOrderUrl(inquiry);

    if (this.whatsappService.isConfigured()) {
      window.open(waUrl, "_blank", "noopener,noreferrer");
      this.feedbackEl.className = "form-feedback success";
      this.feedbackEl.innerHTML = `
        <strong>Mensagem pronta para envio!</strong> Obrigada, ${this.escapeHtml(inquiry.customerName)}.
        Se a janela não abrir automaticamente,
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="form-feedback__link">clique aqui para enviar &rarr;</a>
      `;
    } else {
      this.feedbackEl.className = "form-feedback success";
      this.feedbackEl.innerHTML = `
        <strong>Mensagem montada com carinho, ${this.escapeHtml(inquiry.customerName)}!</strong>
        O contato direto da Juli Fiori ainda será conectado, mas sua mensagem já está pronta abaixo:
        <pre class="form-feedback__preview">${this.escapeHtml(formattedMessage)}</pre>
        <div class="form-feedback__actions">
          <button type="button" class="btn btn--soft btn--sm" id="copyOrderMsgBtn">Copiar mensagem</button>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="form-feedback__link">Abrir no WhatsApp &rarr;</a>
        </div>
      `;

      const copyBtn = document.getElementById("copyOrderMsgBtn");
      copyBtn?.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(formattedMessage);
          copyBtn.textContent = "Mensagem copiada!";
        } catch {
          copyBtn.textContent = "Selecione e copie acima";
        }
      });
    }
  }
}
