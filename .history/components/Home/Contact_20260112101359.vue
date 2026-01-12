<template>
  <section class="contact-section-modern">
    <div class="decoration-blob blob-1"></div>
    <div class="decoration-blob blob-2"></div>

    <div class="container">
      <div class="contact-card-wrapper">
        <div class="row g-0">
          <div
            ref="imageCol"
            class="col-lg-5 col-image position-relative v-hide-slide-left"
            :class="{ 'v-show-reveal': imageVisible }"
          >
            <div class="image-container">
              <NuxtImg
                :src="`${apiBase}${pageData?.image}`"
                :alt="isArabic ? pageData?.name : pageData?.englishName"
                loading="lazy"
                format="webp"
                placeholder
                sizes="sm:100vw lg:40vw"
                width="600"
                height="800"
                class="main-img"
              />

              <div class="image-overlay"></div>

              <div class="image-content">
                <div
                  class="decoration-icon-circle v-hide-zoom-in v-delay-2"
                  :class="{ 'v-show-reveal': imageVisible }"
                >
                  <Icon name="mdi:heart-pulse" size="50" class="pulse-icon" />
                </div>
              </div>
            </div>
          </div>

          <div
            ref="formCol"
            class="col-lg-7 col-form v-hide-slide-right"
            :class="{ 'v-show-reveal': formVisible }"
          >
            <div class="form-wrapper">
              <div class="section-header mb-4">
                <h4 class="sub-title fw-bold">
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
                    <button
                      type="submit"
                      class="main-btn"
                      :disabled="formLoading"
                    >
                      <span v-if="!formLoading">{{
                        isArabic ? "إرسال الرسالة" : "Send Message"
                      }}</span>
                      <span v-else>{{
                        isArabic ? "جاري الإرسال..." : "Sending..."
                      }}</span>
                      <Icon
                        v-if="!formLoading"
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
  </section>
</template>

<script setup>
const {
  public: { apiBase, api },
} = useRuntimeConfig();
const { locale } = useI18n();
const isArabic = computed(() => locale.value === "ar");
const notify = async (type, message) => {
  const awn = await useAwesomeNotify();
  if (!awn) return;
  awn[type](message);
};

// 1. Scroll Animation Logic
// threshold 0.1 triggers when 10% of the column is visible
const { target: imageCol, isVisible: imageVisible } = useScrollReveal(0.1);
const { target: formCol, isVisible: formVisible } = useScrollReveal(0.1);

// 2. Data Fetching
const { data: pageData } = useGetSiteApi().GetAll(`${api.GetPagesDetail}/1`);

// 3. Form Handling
const formLoading = ref(false);
const form = reactive({
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  message: "",
});

const submitForm = async () => {
  formLoading.value = true;

  try {
    const payload = {
      name: `${form.firstName} ${form.lastName}`,
      phone: form.phone,
      email: form.email,
      message: form.message,
    };

    const response = await useHttpForUserApi().post(api.Contact, payload);

    if (response.data.value?.succeeded) {
      await notify(
        "success",
        isArabic.value ? "تم الإرسال بنجاح" : "Message Sent Successfully"
      );

      Object.assign(form, {
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        message: "",
      });
    } else {
      await notify(
        "alert",
        isArabic.value ? "حدث خطأ ما" : "Something went wrong"
      );
    }
  } catch (err) {
    await notify("alert", isArabic.value ? "خطأ في الشبكة" : "Network Error");
  } finally {
    formLoading.value = false;
  }
};
</script>

<style lang="scss" scoped>
$dark: #333;
$grey-bg: #f9f9f9;
$border-color: #eee;

.contact-section-modern {
  padding: 80px 0;
  background-color: #fafdec;
  position: relative;
  overflow: hidden;

  .contact-card-wrapper {
    background: #fff;
    overflow: hidden;
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.05);
    border-radius: 12px;
  }
}

// Decoration Blobs
.decoration-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  z-index: 0;
}
.blob-1 {
  width: 300px;
  height: 300px;
  background: rgba($main, 0.15);
  top: -100px;
  left: -100px;
}
.blob-2 {
  width: 250px;
  height: 250px;
  background: rgba($main, 0.1);
  bottom: -50px;
  right: -50px;
}

// Left Column (Image)
.col-image {
  min-height: 500px;
  background-color: #f0f0f0;

  .image-container {
    width: 100%;
    height: 100%;
    position: relative;
    overflow: hidden;

    .main-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s ease;
    }

    &:hover .main-img {
      transform: scale(1.08);
    }

    .image-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(0, 0, 0, 0.65), transparent);
      z-index: 1;
    }

    .image-content {
      position: absolute;
      bottom: 40px;
      left: 0;
      width: 100%;
      display: flex;
      justify-content: center;
      z-index: 2;

      .decoration-icon-circle {
        width: 80px;
        height: 80px;
        background: $main;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);

        .pulse-icon {
          animation: heartBeat 2s infinite;
        }
      }
    }
  }
}

// Right Column (Form)
.col-form {
  padding: 50px;
  background: #fff;

  @media (max-width: 768px) {
    padding: 30px 20px;
  }

  .sub-title {
    color: $main;
    font-size: 0.9rem;
    letter-spacing: 1px;
    margin-bottom: 0.5rem;
  }

  .main-title {
    font-size: 2.25rem;
    color: $dark;
    font-weight: 300;
    margin-bottom: 1.5rem;
  }
}

// Material Floating Inputs
.input-group-modern {
  position: relative;
  margin-top: 5px;

  input,
  textarea {
    width: 100%;
    padding: 16px 12px;
    border: 1px solid #e2e2e2;
    border-radius: 6px;
    background: #fdfdfd;
    outline: none;
    transition: all 0.3s ease;
    font-size: 1rem;
    color: $dark;

    &:focus {
      border-color: $main;
      background: #fff;
      box-shadow: 0 0 0 4px rgba($main, 0.05);
    }

    &::placeholder {
      color: transparent;
    }

    &:focus + label,
    &:not(:placeholder-shown) + label {
      top: -10px;
      inset-inline-start: 10px;
      font-size: 0.8rem;
      background: #fff;
      padding: 0 6px;
      color: $main;
      font-weight: 600;
    }
  }

  label {
    position: absolute;
    top: 16px;
    inset-inline-start: 12px;
    color: #a0a0a0;
    pointer-events: none;
    transition: all 0.3s ease;
    font-size: 0.95rem;
  }
}

@keyframes heartBeat {
  0% {
    transform: scale(1);
  }
  14% {
    transform: scale(1.15);
  }
  28% {
    transform: scale(1);
  }
  42% {
    transform: scale(1.15);
  }
  70% {
    transform: scale(1);
  }
}

[dir="rtl"] {
  .ms-2 {
    margin-right: 0.5rem;
    margin-left: 0;
  }
}
</style>
