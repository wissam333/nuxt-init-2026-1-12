<template>
  <section class="contact-section-modern">
    <div class="decoration-blob blob-1"></div>
    <div class="decoration-blob blob-2"></div>

    <div class="container">
      <div class="contact-card-wrapper shadow-lg">
        <div class="row g-0">
          <div
            class="col-lg-5 col-image position-relative"
            data-aos="fade-right"
            data-aos-duration="1000"
          >
            <div class="image-container">
              <img
                :src="`${apiBase}/${pageData?.image}`"
                :alt="isArabic ? pageData?.name : pageData?.englishName"
                class="main-img"
                loading="lazy"
                @error="handleImageError"
              />

              <div class="image-overlay"></div>

              <div class="image-content">
                <div
                  class="decoration-icon-circle"
                  data-aos="zoom-in"
                  data-aos-delay="300"
                >
                  <Icon name="mdi:heart-pulse" size="50" class="pulse-icon" />
                </div>

                <div
                  class="overlay-text"
                  data-aos="fade-up"
                  data-aos-delay="400"
                >
                  <h3>
                    {{
                      isArabic
                        ? pageData?.captionArabic
                        : pageData?.captionEnglish
                    }}
                  </h3>
                </div>
              </div>
            </div>
          </div>

          <div
            class="col-lg-7 col-form"
            data-aos="fade-left"
            data-aos-duration="1000"
          >
            <div class="form-wrapper">
              <div class="section-header mb-4">
                <h4 class="sub-title">
                  {{ isArabic ? "تواصل معنا" : "Get in Touch" }}
                </h4>
                <h2 class="main-title">
                  {{
                    isArabic
                      ? "املأ النموذج التالي"
                      : "Apply for free Medical Checkup"
                  }}
                </h2>
              </div>

              <form @submit.prevent="submitForm" class="modern-form">
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <div class="input-group-modern">
                      <input
                        type="text"
                        v-model="form.firstName"
                        required
                        placeholder=" "
                        id="fname"
                      />
                      <label for="fname">{{
                        isArabic ? "الاسم الأول" : "First Name"
                      }}</label>
                    </div>
                  </div>

                  <div class="col-md-6 mb-3">
                    <div class="input-group-modern">
                      <input
                        type="text"
                        v-model="form.lastName"
                        required
                        placeholder=" "
                        id="lname"
                      />
                      <label for="lname">{{
                        isArabic ? "اسم العائلة" : "Last Name"
                      }}</label>
                    </div>
                  </div>

                  <div class="col-md-6 mb-3">
                    <div class="input-group-modern">
                      <input
                        type="tel"
                        v-model="form.phone"
                        required
                        placeholder=" "
                        id="phone"
                      />
                      <label for="phone">{{
                        isArabic ? "رقم الهاتف" : "Phone Number"
                      }}</label>
                    </div>
                  </div>

                  <div class="col-md-6 mb-3">
                    <div class="input-group-modern">
                      <input
                        type="email"
                        v-model="form.email"
                        required
                        placeholder=" "
                        id="email"
                      />
                      <label for="email">{{
                        isArabic ? "البريد الإلكتروني" : "Your Email"
                      }}</label>
                    </div>
                  </div>

                  <div class="col-12 mb-4">
                    <div class="input-group-modern">
                      <textarea
                        v-model="form.message"
                        required
                        placeholder=" "
                        id="msg"
                        rows="3"
                      ></textarea>
                      <label for="msg">{{
                        isArabic ? "رسالتك" : "Your Message"
                      }}</label>
                    </div>
                  </div>

                  <div class="col-12">
                    <button type="submit" class="btn-lime" :disabled="loading">
                      <span v-if="!loading">{{
                        isArabic ? "إرسال الرسالة" : "Send Message"
                      }}</span>
                      <span v-else>{{
                        isArabic ? "جاري الإرسال..." : "Sending..."
                      }}</span>
                      <Icon
                        v-if="!loading"
                        name="mdi:arrow-right"
                        class="ms-2"
                      />
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="showToast" class="toast-custom" :class="toastType">
      <Icon :name="toastIcon" />
      <span>{{ toastMessage }}</span>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  pageData: {
    type: Object,
    required: true,
  },
});

const {
  public: { apiBase, api },
} = useRuntimeConfig();
const { locale } = useI18n();
const isArabic = computed(() => locale.value === "ar");

// Form State
const loading = ref(false);
const form = reactive({
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  message: "",
});

// Toast State
const showToast = ref(false);
const toastMessage = ref("");
const toastType = ref("success");
const toastIcon = ref("");

// Fallback image if API image is broken/missing
const handleImageError = (e) => {
  e.target.src = "/images/placeholder-medical.jpg"; // Ensure you have a placeholder
};

const submitForm = async () => {
  loading.value = true;
  try {
    const payload = {
      name: `${form.firstName} ${form.lastName}`,
      phone: form.phone,
      email: form.email,
      message: form.message,
    };

    // Simulating API call based on your structure
    const response = await useHttpForUserApi().post(api.Contact, payload);

    if (response.data.value?.succeeded) {
      triggerToast(
        "success",
        isArabic.value ? "تم الإرسال بنجاح" : "Message Sent Successfully"
      );
      // Reset Form
      Object.keys(form).forEach((key) => (form[key] = ""));
    } else {
      triggerToast(
        "error",
        isArabic.value ? "حدث خطأ" : "Something went wrong"
      );
    }
  } catch (err) {
    triggerToast("error", isArabic.value ? "خطأ في الشبكة" : "Network Error");
  } finally {
    loading.value = false;
  }
};

const triggerToast = (type, msg) => {
  toastType.value = type;
  toastMessage.value = msg;
  toastIcon.value =
    type === "success" ? "mdi:check-circle" : "mdi:alert-circle";
  showToast.value = true;
  setTimeout(() => (showToast.value = false), 4000);
};
</script>

<style lang="scss" scoped>
$lime: #c1d82f; // The color from your image
$dark: #333;
$grey-bg: #f9f9f9;
$border-color: #eee;

.contact-section-modern {
  padding: 80px 0;
  background-color: #fcfcfc;
  position: relative;
  overflow: hidden;

  .contact-card-wrapper {
    background: #fff;
    border-radius: 20px;
    overflow: hidden;
  }
}

// --- Decoration Blobs ---
.decoration-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  z-index: 0;
}
.blob-1 {
  width: 300px;
  height: 300px;
  background: rgba($lime, 0.15);
  top: -100px;
  left: -100px;
}
.blob-2 {
  width: 250px;
  height: 250px;
  background: rgba($lime, 0.1);
  bottom: -50px;
  right: -50px;
}

// --- Left Column (Image) ---
.col-image {
  min-height: 500px;
  background-color: #eee;

  .image-container {
    width: 100%;
    height: 100%;
    position: relative;
    overflow: hidden;

    .main-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }

    // Hover effect on image
    &:hover .main-img {
      transform: scale(1.05);
    }

    // Overlay to match the medical tone
    .image-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent);
      z-index: 1;
    }

    .image-content {
      position: absolute;
      bottom: 40px;
      left: 0;
      width: 100%;
      padding: 0 30px;
      z-index: 2;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;

      .decoration-icon-circle {
        width: 80px;
        height: 80px;
        background: rgba($lime, 0.9);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        margin-bottom: 20px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);

        .pulse-icon {
          animation: heartBeat 2s infinite;
        }
      }

      .overlay-text h3 {
        color: #fff;
        font-weight: 700;
        letter-spacing: 1px;
        text-transform: uppercase;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
      }
    }
  }
}

// --- Right Column (Form) ---
.col-form {
  padding: 50px;
  background: #fff;

  @media (max-width: 768px) {
    padding: 30px 20px;
  }

  .sub-title {
    color: $lime;
    font-size: 1rem;
    font-weight: 600;
    text-transform: uppercase;
    margin-bottom: 0.5rem;
  }

  .main-title {
    font-size: 2rem;
    color: $dark;
    font-weight: 400; // Thin font per image
  }
}

// --- Modern Floating Inputs (Material Style) ---
.input-group-modern {
  position: relative;
  margin-top: 5px;

  input,
  textarea {
    width: 100%;
    padding: 15px;
    border: 1px solid #e0e0e0;
    border-radius: 4px; // Slight radius like image
    background: #fdfdfd;
    outline: none;
    transition: all 0.3s ease;
    font-size: 1rem;
    color: $dark;

    &:focus,
    &:not(:placeholder-shown) {
      border-color: $lime;
      background: #fff;
    }

    // Hide placeholder visually but keep for accessibility
    &::placeholder {
      color: transparent;
    }

    // Label Animation
    &:focus + label,
    &:not(:placeholder-shown) + label {
      top: -10px;
      left: 10px;
      font-size: 0.8rem;
      background: #fff;
      padding: 0 5px;
      color: $lime;
    }
  }

  label {
    position: absolute;
    top: 15px;
    left: 15px;
    color: #999;
    pointer-events: none;
    transition: all 0.3s ease;
    font-size: 0.95rem;
  }
}

// --- Button ---
.btn-lime {
  background-color: $lime;
  color: #fff;
  border: none;
  padding: 15px 40px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 10px;

  &:hover {
    background-color: darken($lime, 10%);
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba($lime, 0.4);
  }

  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
    transform: none;
  }
}

// --- Toast ---
.toast-custom {
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 15px 25px;
  border-radius: 8px;
  color: white;
  display: flex;
  align-items: center;
  gap: 10px;
  z-index: 1000;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  animation: slideIn 0.3s ease-out;

  &.success {
    background-color: #4caf50;
  }
  &.error {
    background-color: #f44336;
  }
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes heartBeat {
  0% {
    transform: scale(1);
  }
  14% {
    transform: scale(1.1);
  }
  28% {
    transform: scale(1);
  }
  42% {
    transform: scale(1.1);
  }
  70% {
    transform: scale(1);
  }
}
</style>
