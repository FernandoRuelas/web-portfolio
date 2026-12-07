<template>
  <v-form id="FormEmail" v-model="valid" class="contact-form" @submit.prevent="verifyForm">
    <v-text-field v-model="form.name" :label="`${$t('yourName')} *`" outlined required hide-details="auto" color="primary"></v-text-field>
    <v-text-field v-model="form.email" :label="$t('yourEmail')" outlined type="email" :rules="[emailRule]" hide-details="auto" color="primary"></v-text-field>
    <v-text-field v-model="form.tel" :label="`${$t('yourPhoneNumber')} *`" outlined required type="tel" hide-details="auto" color="primary"></v-text-field>
    <v-textarea v-model="form.message" :label="`${$t('writeMeAMessage')} *`" outlined required rows="4" hide-details="auto" color="primary"></v-textarea>
    <!-- Mientras se envía, el botón lo dice y no se puede pulsar dos veces -->
    <button type="submit" class="btn btn-line contact-send" :disabled="!isFormValid || sending" :aria-busy="String(sending)">
      <template v-if="sending">{{ $t("sending") }}<span class="send-spin" aria-hidden="true"></span></template>
      <template v-else>{{ $t("send") }}<v-icon small>mdi-send</v-icon></template>
    </button>
  </v-form>
</template>

<script>
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";

export default {
  data() {
    return {
      valid: false,
      sending: false,
      form: {
        name: "",
        email: "",
        message: "",
        tel: "",
      },
      userId: "uy_YVeT0GsY0S2KsU",
      emailRule: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || this.$t("validEmail"),
    };
  },
  computed: {
    isFormValid() {
      // Verifica que el nombre no esté vacío
      const isNameValid = this.form.name.trim().length > 0;

      // Verifica que el correo sea válido
      // const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      // const isEmailValid = emailRegex.test(this.form.email);

      // Verifica que el mensaje no esté vacío
      const isMessageValid = this.form.message.trim().length > 0;

      return isNameValid && this.form.tel && isMessageValid;
    },
  },
  methods: {
    verifyForm() {
      const self = this;
      const message = `${this.$t("sentForm1")} "${this.form.tel}" ${this.$t("sentForm2")}`;

      Swal.fire({
        title: self.$t("sentFormQuestion"),
        text: message,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#6b3fc9",
        cancelButtonColor: "#757575",
        confirmButtonText: `<span style="color: white;">${self.$t("send")}</span>`,
        cancelButtonText: `<span style="color: white;">${self.$t("cancel")}</span>`,
        reverseButtons: true,
        customClass: {
          title: "swal-custom-title",
          container: "swal-custom-content",
        },
      }).then((result) => {
        if (result.isConfirmed) {
          self.submitForm();
        }
      });
    },
    submitForm() {
      const self = this;
      const serviceID = "service_it7ncls";
      const templateID = "template_fia2zp1";
      const userID = this.userId;
      this.sending = true;
      const templateParams = {
        from_name: this.form.name,
        from_email: this.form.email,
        from_tel: this.form.tel,
        message: this.form.message,
      };
      emailjs
        .send(serviceID, templateID, templateParams, userID)
        .then((response) => {
          console.log("Correo enviado", response);
          self.sending = false;
          Swal.fire({
            text: self.$t("emailSend"),
            icon: "success",
            showCancelButton: false,
            showConfirmButton:false,
            customClass: {
              title: "swal-custom-title",
              container: "swal-custom-content",
            },
          });
        })
        .catch((err) => {
          console.error("Error al enviar el correo", err);
          self.sending = false;

          Swal.fire({
            text: self.$t("emailSendError"),
            icon: "error",
            showCancelButton: false,
            showConfirmButton:false,
            customClass: {
              title: "swal-custom-title",
              container: "swal-custom-content",
            },
          });
        });

      // Limpia los campos del formulario
      this.form.name = "";
      this.form.email = "";
      this.form.tel = "";
      this.form.message = "";
    },
  },
};
</script>

<style>
.contact-form {
  display: grid;
  gap: 16px;
}
.contact-send {
  justify-self: start;
  margin-top: 4px;
}
.send-spin {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid currentColor;
  border-right-color: transparent;
  animation: send-spin 700ms linear infinite;
}
@keyframes send-spin {
  to {
    transform: rotate(360deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  .send-spin {
    animation-duration: 1600ms;
  }
}
.contact-send[aria-busy="true"]:disabled {
  opacity: 0.8;
  cursor: progress;
}
.contact-send:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  transform: none;
}
</style>
