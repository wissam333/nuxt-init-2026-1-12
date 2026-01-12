<template>
  <footer class="footer-component">
    <div class="newsletter-section">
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
            <form @submit.prevent="handleSubscribe" class="newsletter-form">
              <input
                type="email"
                class="form-control"
                :placeholder="
                  isArabic ? 'أدخل بريدك الإلكتروني' : 'Enter Your Email'
                "
              />
              <button type="submit" class="btn btn-white">
                {{ isArabic ? "إرسال" : "SUBMIT" }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>

    <div class="main-footer py-5">
      <div class="container">
        <div class="row gy-5">
          <div class="col-lg-4 col-md-6">
            <div class="footer-brand mb-4">
              <img
                src="/logo/logo.png"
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
                  size="20"
                />
              </a>
            </div>
          </div>

          <div class="col-lg-5 col-md-6">
            <div class="row">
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

            <div v-if="contactInfo" class="contact-info">
              <div
                class="html-content"
                v-html="
                  isArabic
                    ? contactInfo.description1
                    : contactInfo.englishDescription1
                "
              ></div>

              <div class="mt-3 d-flex align-items-center gap-2 contact-item">
                <Icon name="ri:mail-line" class="contact-icon" />
                <span>panafrica@gmail.com</span>
              </div>
            </div>

            <div v-else class="skeleton-text"></div>
          </div>
        </div>
      </div>
    </div>

    <div class="copyright-bar">
      <div class="container">
        <div class="row">
          <div class="col-12">
            <p class="mb-0 text-white opacity-75 small">
              Copyright {{ new Date().getFullYear() }} @ Pan Africa Medical &
              Health Services
            </p>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const { locale } = useI18n();
const {
  public: { apiBase, api },
} = useRuntimeConfig();

const isArabic = computed(() => locale.value === "ar");

// 1. Fetch Footer Links
// Assuming categoryId=3 based on your provided JSON
const { data: footerLinksData } = await useGetSiteApi().GetAll(
  `${api.Blocks}?categoryId=3`
);

// 2. Fetch Contact Info
// Assuming ID 1 based on your provided JSON
const { data: contactInfo } = await useGetSiteApi().Get(`${api.Pages}/1`);

// 3. Social Links Logic (Composables)
const socialLinks = computed(() => {
  const allSocials = useMenusSocial().value?.items || [];
  return allSocials.filter((s) => s.isActive);
});

// Logic to split links into two columns for better layout
const linksList = computed(() => footerLinksData.value?.items || []);

const firstColumnLinks = computed(() => {
  // Taking roughly the first half
  const half = Math.ceil(linksList.value.length / 2);
  return linksList.value.slice(0, half);
});

const secondColumnLinks = computed(() => {
  const half = Math.ceil(linksList.value.length / 2);
  return linksList.value.slice(half);
});

const handleSubscribe = () => {
  // Newsletter submission logic
  console.log("Subscribing...");
};
</script>

<style lang="scss" scoped>
// Variables
$color-lime: #bed62f; // The specific green from the image
$color-black: #000000;
$color-dark-grey: #1a1a1a;
$color-white: #ffffff;
$color-hover: #c1d82f;

.footer-component {
  width: 100%;
  overflow: hidden;
}

// --- Newsletter Section ---
.newsletter-section {
  background-color: $color-lime;
  padding: 2.5rem 0;
  position: relative;

  // Decorative white triangle edge effect could go here if using SVG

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
      color: #fff;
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

  .footer-logo {
    max-width: 200px;
    height: auto;
    filter: brightness(0) invert(1); // Ensures logo is white if it's black
  }

  .footer-title {
    font-weight: 700;
    font-size: 1.1rem;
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
          color: $color-lime;
          transform: translateX(5px);
        }
      }
    }
  }

  // Socials
  .social-links {
    .social-link {
      width: 35px;
      height: 35px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: $color-lime; // Icons are green as per image
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-3px);
        color: $color-white;
      }
    }
  }

  // Contact Info
  .contact-info {
    :deep(p) {
      margin-bottom: 0.5rem;
      opacity: 0.8;
      font-size: 0.9rem;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .contact-item {
      color: $color-lime;
      span {
        color: $color-white;
        opacity: 0.8;
      }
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
}
</style>
