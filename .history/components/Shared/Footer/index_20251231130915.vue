<template>
  <footer class="footer-component">
    <div
      class="newsletter-section cont"
      data-aos="flip-up"
      data-aos-duration="800"
    >
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 mb-4 mb-lg-0">
            <div class="d-flex align-items-center gap-3">
              <div class="newsletter-icon">
                <Icon name="ri:mail-send-fill" size="40" class="text-white" />
              </div>
              <div class="newsletter-text">
                <h3 class="mb-1 text-white">
                  {{ isArabic ? "النشرة البريدية" : "Newsletter" }}
                </h3>
                <p class="mb-0 text-white opacity-75">
                  {{
                    isArabic
                      ? "اشترك لتصلك أحدث أخبارنا"
                      : "Sign up to receive our latest news"
                  }}
                </p>
              </div>
            </div>
          </div>

          <div class="col-lg-6">
            <form @submit.prevent="submitNewsletter" class="newsletter-form">
              <input
                type="email"
                class="form-control"
                :placeholder="
                  isArabic ? 'أدخل بريدك الإلكتروني' : 'Enter Your Email'
                "
                v-model="email"
              />
              <button type="submit" class="btn btn-white">
                {{ isArabic ? "إرسال" : "SUBMIT" }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>

    <div class="main-footer pb-5">
      <div class="cont">
        <div class="row gy-5">
          <div class="col-lg-4 col-md-6">
            <div class="footer-brand mb-4">
              <img
                src="/logo/logo3.png"
                alt="Pan Africa Logo"
                class="footer-logo"
              />
            </div>

            <div class="social-links d-flex gap-3 mt-4">
              <a
                v-for="social in socialLinks"
                :key="social.id"
                :href="social?.url"
                target="_blank"
                class="social-link"
                :aria-label="social.englishName"
              >
                <Icon
                  :name="`ri:${social.englishName.toLowerCase()}-fill`"
                  size="24"
                />
              </a>
            </div>
          </div>

          <div class="col-lg-5 col-md-6">
            <div class="row">
              <h5 class="footer-title mb-4">
                {{ isArabic ? "روابط سريعة" : "Quick Links" }}
              </h5>
              <div class="col-6">
                <ul class="footer-links list-unstyled">
                  <li
                    v-for="link in firstColumnLinks"
                    :key="link.id"
                    class="mb-3"
                  >
                    <NuxtLink
                      :to="link.pageUrl || link.url"
                      class="text-decoration-none"
                    >
                      {{ isArabic ? link.name : link.englishName }}
                    </NuxtLink>
                  </li>
                </ul>
              </div>
              <div class="col-6">
                <ul class="footer-links list-unstyled">
                  <li
                    v-for="link in secondColumnLinks"
                    :key="link.id"
                    class="mb-3"
                  >
                    <NuxtLink
                      :to="link.pageUrl || link.url"
                      class="text-decoration-none"
                    >
                      {{ isArabic ? link.name : link.englishName }}
                    </NuxtLink>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div class="col-lg-3 col-md-12">
            <h5 class="footer-title mb-4">
              {{ isArabic ? "اتصل بنا" : "Contact us" }}
            </h5>

            <div class="contact-list" v-if="contactData.hasData">
              <div class="contact-item" v-if="contactData.info">
                <div class="icon-box"><Icon name="mdi:globe" /></div>
                <div class="info-text ltr-force">{{ contactData.info }}</div>
              </div>

              <div class="contact-item" v-if="contactData.info2">
                <div class="icon-box"><Icon name="mdi:phone" /></div>
                <div class="info-text ltr-force">{{ contactData.info2 }}</div>
              </div>

              <div class="contact-item" v-if="contactData.info3">
                <div class="icon-box"><Icon name="mdi:email" /></div>
                <div class="info-text">{{ contactData.info3 }}</div>
              </div>

              <div class="contact-item" v-if="contactData.info4">
                <div class="icon-box"><Icon name="mdi:map-marker" /></div>
                <div class="info-text">{{ contactData.info4 }}</div>
              </div>

              <div class="contact-item" v-if="contactData.info5">
                <div class="icon-box"><Icon name="mdi:web" /></div>
                <div class="info-text">{{ contactData.info5 }}</div>
              </div>
            </div>
            <div v-else class="skeleton-text"></div>
          </div>
        </div>
      </div>
    </div>

    <div class="copyright-bar">
      <div class="cont">
        <div class="row">
          <div class="col-12">
            <p class="mb-0 text-white opacity-75 small">
              {{ $i18n.locale === "ar" ? "حقوق الطبع والنشر" : "Copyright" }}
              {{ new Date().getFullYear() }} &copy;
              {{
                $i18n.locale === "ar"
                  ? "خدمات الصحة والطب في عموم أفريقيا"
                  : "Pan Africa Medical & Health Services"
              }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
  const { $awn } = useNuxtApp();
const { locale } = useI18n();
const {
  public: { apiBase, api },
} = useRuntimeConfig();

const isArabic = computed(() => locale.value === "ar");

// 1. Fetch Footer Links
const { data: footerLinksData } = await useGetSiteApi().GetAll(
  `${api.GetMenuDetail}?categoryId=3`
);

// 2. Fetch Contact Info Page (ID 1)
const { data: contactInfoRaw } = await useGetSiteApi().GetAll(
  `${api.GetPagesDetail}/1`
);

// 3. Social Links Logic
const socialLinks = computed(() => {
  const allSocials = useMenusSocial().value?.items || [];
  return allSocials.filter((s) => s.isActive);
});

// 4. Footer Columns Logic
const linksList = computed(() => footerLinksData.value?.items || []);

const firstColumnLinks = computed(() => {
  const half = Math.ceil(linksList.value.length / 2);
  return linksList.value.slice(0, half);
});

const secondColumnLinks = computed(() => {
  const half = Math.ceil(linksList.value.length / 2);
  return linksList.value.slice(half);
});

// 5. PARSING LOGIC (New) - Extracts text from <p> tags
const contactData = computed(() => {
  if (!contactInfoRaw.value) return { hasData: false };

  const description =
    locale.value === "en"
      ? contactInfoRaw.value.englishDescription1
      : contactInfoRaw.value.description1;

  if (!description) return { hasData: false };

  try {
    // Regex to grab content inside <p> tags
    const matches = [...description.matchAll(/<p[^>]*>(.*?)<\/p>/g)].map((m) =>
      m[1].trim()
    );

    if (matches.length) {
      useEmail().value = matches[2].match(/\S*@\S*/g)[0];
      useNumber().value = matches[0].match(/\d+/g)[0];
      return {
        hasData: true,
        info: matches[0] || "",
        info2: matches[1] || "",
        info3: matches[2] || "",
        info4: matches[3] || "",
        info5: matches[4] || "",
      };
    }
  } catch (e) {
    console.error("Error parsing contact details", e);
  }

  // Fallback if parsing fails but description exists (just show raw strip tags if needed, or nothing)
  return { hasData: false };
});

let email = ref("");
let loading = ref(false);
// Submit function
const submitNewsletter = async () => {
  loading.value = true;

  const { data, pending } = await useFetch(api.newsletters, {
    baseURL: apiBase,
    method: "POST",
    body: {
      email: email.value,
    },
  });

  if (data.value?.succeeded) {
    // Reset form
    email.value = null;
    // Show success message
    $awn.success(
      locale.value === "ar" ? "تم الاشتراك بنجاح" : "Subscription successful"
    );
  } else if (data.value?.messages[0] == "Newsletter already Found!") {
    $awn.warning(
      locale.value === "ar"
        ? "البريد الإلكتروني مشترك بالفعل"
        : "Email already subscribed"
    );
  } else {
    $awn.alert(
      locale.value === "ar"
        ? "حدث خطأ أثناء الإرسال"
        : "An error occurred during submission"
    );
  }

  loading.value = false;
};
</script>

<style lang="scss" scoped>
// Variables
$color-black: #000000;
$color-dark-grey: #1a1a1a;
$color-white: #ffffff;
$color-hover: #c1d82f;
$main: #c1d82f; // Assuming this is your green brand color

.footer-component {
  width: 100%;
  overflow: hidden;
}

// --- Newsletter Section ---
.newsletter-section {
  background-color: $main;
  padding: 2.5rem 0;
  position: relative;
  margin-bottom: -75px;

  .newsletter-text {
    h3 {
      font-weight: 700;
      font-size: 1.8rem;
    }
  }

  .newsletter-form {
    display: flex;
    gap: 10px;

    input {
      border: none;
      border-radius: 0;
      padding: 12px 20px;
      background: rgba(255, 255, 255, 0.4);
      color: #333;
      font-weight: 500;
      width: 100%;

      &::placeholder {
        color: rgba(255, 255, 255, 0.8);
      }

      &:focus {
        background: rgba(255, 255, 255, 0.6);
        box-shadow: none;
      }
    }

    button {
      background: $color-white;
      color: #333;
      border-radius: 0;
      padding: 0 30px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      border: none;
      transition: all 0.3s ease;

      &:hover {
        background: #333;
        color: $color-white;
      }
    }
  }
}

// --- Main Footer ---
.main-footer {
  background-color: $color-black;
  color: $color-white;
  padding-top: 150px;

  .footer-brand {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
  .footer-logo {
    height: auto;
    width: 90%;
  }

  .footer-title {
    font-weight: 700;
    font-size: 1.1rem;
    position: relative;
    padding-bottom: 15px;
  }

  // Links
  .footer-links {
    li {
      a {
        color: $color-white;
        opacity: 0.8;
        font-size: 0.95rem;
        transition: all 0.3s ease;
        position: relative;
        display: inline-block;

        &:hover {
          opacity: 1;
          color: $main;
          transform: translateX(5px);
        }
      }
    }
  }

  // Socials
  .social-links {
    width: 90%;
    justify-content: center;
    .social-link {
      width: 35px;
      height: 35px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: $main;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-3px);
        color: $color-white;
      }
    }
  }

  // --- NEW CONTACT LIST STYLES ---
  .contact-list {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }

  .contact-item {
    display: grid;
    grid-template-columns: 25px 1fr;
    gap: 10px;
    align-items: start;

    .icon-box {
      color: $main;
      font-size: 18px;
      display: flex;
      justify-content: flex-start; // Aligns icon left
      margin-top: 3px;
      width: 25px;
    }

    .info-text {
      color: $color-white;
      opacity: 0.8;
      font-size: 0.95rem;
      line-height: 1.5;
      word-break: break-word;
      text-align: start;
    }
  }
}

// --- Copyright ---
.copyright-bar {
  background-color: $color-black;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 1.5rem 0;
}

// RTL Adjustments
[dir="rtl"] {
  .footer-links li a:hover {
    transform: translateX(-5px);
  }

  // Ensure LTR force works for phone numbers in RTL
  .ltr-force {
    direction: ltr;
    text-align: right;
  }
}
</style>
