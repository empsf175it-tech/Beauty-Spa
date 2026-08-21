/**
 * ÉLYSÉEN SANCTUARY — INTERACTIVE BOOKING MODAL
 * Multi-step luxury appointment reservation flow with real-time summary and validation.
 */

class BookingModalManager {
  constructor() {
    this.modalBackdrop = document.getElementById("bookingModal");
    this.closeBtn = document.getElementById("closeBookingModalBtn");
    this.form = document.getElementById("appointmentBookingForm");
    this.currentStep = 1;
    this.totalSteps = 3;

    this.bookingState = {
      treatment: "24K Cellular Gold Radiance Facial",
      specialist: "First Available Master Specialist",
      date: "",
      timeSlot: "11:00 AM",
      name: "",
      email: "",
      phone: "",
      notes: ""
    };

    this.init();
  }

  init() {
    if (!this.modalBackdrop) return;

    // Attach trigger listeners
    document.querySelectorAll(".js-book-trigger, [data-action='book']").forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        e.preventDefault();
        const preselectedTreatment = trigger.getAttribute("data-treatment");
        this.open(preselectedTreatment);
      });
    });

    // Close handlers
    if (this.closeBtn) {
      this.closeBtn.addEventListener("click", () => this.close());
    }

    this.modalBackdrop.addEventListener("click", (e) => {
      if (e.target === this.modalBackdrop) this.close();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.isOpen()) this.close();
    });

    // Time Slot chips click
    const timeSlots = document.querySelectorAll(".time-slot-chip");
    timeSlots.forEach((slot) => {
      slot.addEventListener("click", () => {
        timeSlots.forEach((s) => s.classList.remove("selected"));
        slot.classList.add("selected");
        this.bookingState.timeSlot = slot.getAttribute("data-time") || slot.innerText;
        this.updateSummary();
      });
    });

    // Step buttons
    const nextBtn = document.getElementById("bookingNextBtn");
    const prevBtn = document.getElementById("bookingPrevBtn");

    if (nextBtn) {
      nextBtn.addEventListener("click", () => this.handleNextStep());
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => this.handlePrevStep());
    }

    // Input listeners
    const treatmentSelect = document.getElementById("bookingTreatmentSelect");
    if (treatmentSelect) {
      treatmentSelect.addEventListener("change", (e) => {
        this.bookingState.treatment = e.target.value;
        this.updateSummary();
      });
    }

    const dateInput = document.getElementById("bookingDateInput");
    if (dateInput) {
      // Set min date to tomorrow
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const minStr = tomorrow.toISOString().split("T")[0];
      dateInput.min = minStr;
      dateInput.value = minStr;
      this.bookingState.date = minStr;

      dateInput.addEventListener("change", (e) => {
        this.bookingState.date = e.target.value;
        this.updateSummary();
      });
    }
  }

  open(preselectedTreatment = null) {
    if (preselectedTreatment) {
      this.bookingState.treatment = preselectedTreatment;
      const selectEl = document.getElementById("bookingTreatmentSelect");
      if (selectEl) {
        selectEl.value = preselectedTreatment;
      }
    }

    this.currentStep = 1;
    this.renderStep();
    this.updateSummary();
    this.modalBackdrop.classList.add("is-active");
    document.body.style.overflow = "hidden";
  }

  close() {
    this.modalBackdrop.classList.remove("is-active");
    document.body.style.overflow = "";
  }

  isOpen() {
    return this.modalBackdrop.classList.contains("is-active");
  }

  handleNextStep() {
    if (this.currentStep === 1) {
      const treatmentSelect = document.getElementById("bookingTreatmentSelect");
      if (!treatmentSelect || !treatmentSelect.value) {
        alert("Please select your desired ritual.");
        return;
      }
      this.bookingState.treatment = treatmentSelect.value;
      const specialistSelect = document.getElementById("bookingSpecialistSelect");
      if (specialistSelect) {
        this.bookingState.specialist = specialistSelect.value;
      }
      this.currentStep = 2;
      this.renderStep();
    } else if (this.currentStep === 2) {
      const dateInput = document.getElementById("bookingDateInput");
      if (!dateInput || !dateInput.value) {
        alert("Please select a preferred date for your ritual.");
        return;
      }
      this.bookingState.date = dateInput.value;
      this.currentStep = 3;
      this.renderStep();
    } else if (this.currentStep === 3) {
      // Validate Guest Info
      const nameInput = document.getElementById("bookingGuestName");
      const emailInput = document.getElementById("bookingGuestEmail");
      const phoneInput = document.getElementById("bookingGuestPhone");

      let valid = true;
      if (!nameInput.value.trim()) {
        nameInput.parentElement.classList.add("has-error");
        valid = false;
      } else {
        nameInput.parentElement.classList.remove("has-error");
      }

      if (!emailInput.value.trim() || !emailInput.value.includes("@")) {
        emailInput.parentElement.classList.add("has-error");
        valid = false;
      } else {
        emailInput.parentElement.classList.remove("has-error");
      }

      if (!phoneInput.value.trim()) {
        phoneInput.parentElement.classList.add("has-error");
        valid = false;
      } else {
        phoneInput.parentElement.classList.remove("has-error");
      }

      if (!valid) return;

      this.bookingState.name = nameInput.value.trim();
      this.bookingState.email = emailInput.value.trim();
      this.bookingState.phone = phoneInput.value.trim();
      const notesInput = document.getElementById("bookingGuestNotes");
      if (notesInput) {
        this.bookingState.notes = notesInput.value.trim();
      }

      // Submit / Show confirmation
      this.renderSuccess();
    }
  }

  handlePrevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.renderStep();
    }
  }

  renderStep() {
    // Update step classes
    document.querySelectorAll(".step-item").forEach((el, index) => {
      const stepNum = index + 1;
      el.classList.remove("active", "completed");
      if (stepNum === this.currentStep) {
        el.classList.add("active");
      } else if (stepNum < this.currentStep) {
        el.classList.add("completed");
      }
    });

    // Toggle step containers
    document.querySelectorAll(".booking-step-content").forEach((panel) => {
      panel.style.display = "none";
    });

    const activePanel = document.getElementById(`bookingStep${this.currentStep}`);
    if (activePanel) {
      activePanel.style.display = "block";
    }

    const prevBtn = document.getElementById("bookingPrevBtn");
    const nextBtn = document.getElementById("bookingNextBtn");

    if (prevBtn) {
      prevBtn.style.display = this.currentStep === 1 ? "none" : "inline-flex";
    }

    if (nextBtn) {
      if (this.currentStep === 3) {
        nextBtn.innerHTML = `Confirm Reservation <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
      } else {
        nextBtn.innerHTML = `Continue <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
      }
    }
  }

  updateSummary() {
    const summaryTreatment = document.getElementById("summaryTreatment");
    const summarySpecialist = document.getElementById("summarySpecialist");
    const summaryDateTime = document.getElementById("summaryDateTime");

    if (summaryTreatment) summaryTreatment.innerText = this.bookingState.treatment;
    if (summarySpecialist) summarySpecialist.innerText = this.bookingState.specialist;
    if (summaryDateTime) {
      summaryDateTime.innerText = `${this.bookingState.date || "Selected Date"} at ${this.bookingState.timeSlot}`;
    }
  }

  renderSuccess() {
    const randomCode = "ELY-" + Math.floor(100000 + Math.random() * 900000);
    const bodyEl = document.querySelector(".modal-body");
    const footerEl = document.querySelector(".modal-footer-nav");
    const stepsEl = document.querySelector(".booking-steps");

    if (stepsEl) stepsEl.style.display = "none";
    if (footerEl) footerEl.style.display = "none";

    if (bodyEl) {
      bodyEl.innerHTML = `
        <div class="success-confirmation">
          <div class="success-icon-wrap">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 6L9 17l-5-5"/>
            </svg>
          </div>
          <h3>Your Ritual is Reserved</h3>
          <p style="color: var(--text-secondary); margin-top: 0.5rem;">
            A confirmation sanctuary dispatch has been forwarded to <strong>${this.bookingState.email}</strong>.
          </p>
          <div class="success-booking-code">${randomCode}</div>

          <div class="booking-summary-box" style="text-align: left; max-width: 480px; margin: 0 auto 2rem auto;">
            <div class="summary-row">
              <span style="color: var(--text-muted);">Guest:</span>
              <strong>${this.bookingState.name}</strong>
            </div>
            <div class="summary-row">
              <span style="color: var(--text-muted);">Ritual:</span>
              <strong>${this.bookingState.treatment}</strong>
            </div>
            <div class="summary-row">
              <span style="color: var(--text-muted);">Date & Time:</span>
              <strong>${this.bookingState.date} (${this.bookingState.timeSlot})</strong>
            </div>
            <div class="summary-row">
              <span style="color: var(--text-muted);">Specialist:</span>
              <strong>${this.bookingState.specialist}</strong>
            </div>
          </div>

          <button type="button" class="btn btn-primary" onclick="window.bookingModalInstance.close()">
            Return to Sanctuary
          </button>
        </div>
      `;
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  window.bookingModalInstance = new BookingModalManager();
});
