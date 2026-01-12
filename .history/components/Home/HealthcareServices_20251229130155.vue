<template>
  <section class="services-section py-5">
    <div class="container">
      <Swiper
        :modules="[SwiperAutoplay, SwiperPagination]"
        :slides-per-view="1"
        :space-between="20"
        :loop="true"
        :autoplay="{
          delay: 3000,
          disableOnInteraction: false,
        }"
        :pagination="{
          clickable: true,
          dynamicBullets: true
        }"
        :breakpoints="{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1200: { slidesPerView: 4 }
        }"
        class="service-swiper"
      >
        <SwiperSlide 
          v-for="(service, index) in services" 
          :key="index"
          class="pb-5" 
        >
          <div 
            class="service-card h-100 d-flex flex-column justify-content-between"
            :class="getCardStyle(index)"
            data-aos="fade-up"
            :data-aos-delay="index * 100"
          >
            <div class="card-content">
              <h3 class="service-title mb-3">
                {{ isArabic ? service.name : service.englishName }}
              </h3>
              <p class="service-desc">
                {{ isArabic ? service.description1 : service.englishDescription1 }}
              </p>
            </div>

            <div class="card-footer-custom d-flex align-items-end justify-content-between mt-4">
              <div class="icon-wrapper">
                <NuxtImg 
                  :src="service.image" 
                  :alt="service.englishName"
                  class="service-icon"
                  width="50"
                  height="50"
                />
              </div>
              
              <div class="number-badge">
                <span>{{ (index + 1).toString().padStart(2, '0') }}</span>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue';
// If you are using @nuxtjs/i18n
const { locale } = useI18n();
import AOS from 'aos';
import 'aos/dist/aos.css';

// Check if current locale is Arabic
const isArabic = computed(() => locale.value === 'ar');

// Initialize AOS
onMounted(() => {
  AOS.init({
    duration: 800,
    once: true,
  });
});

// Data Structure as requested
const services = [
  {
    name: "مستحضرات صيدلانية",
    englishName: "Pharmaceuticals",
    description1: "استيراد وتوزيع الأدوية والمستلزمات الطبية عالية الجودة",
    englishDescription1: "Import and distribution of quality pharmaceuticals and medical supplies",
    image: "/images/icon-pharma.png" // Replace with your actual asset path
  },
  {
    name: "مشاريع الرعاية الصحية",
    englishName: "Healthcare Projects",
    description1: "تصميم وتنفيذ العيادات والمستشفيات",
    englishDescription1: "Design & implementation of clinics and hospitals",
    image: "/images/icon-project.png"
  },
  {
    name: "خدمات استشارية",
    englishName: "Consulting Services",
    description1: "استشارات الرعاية الصحية وخبرة الإدارة الطبية",
    englishDescription1: "Healthcare consulting & medical management expertise",
    image: "/images/icon-consult.png"
  },
  {
    name: "الرعاية الصحية المنزلية",
    englishName: "Home Healthcare",
    description1: "خدمات رعاية صحية منزلية شاملة للمرضى",
    englishDescription1: "Comprehensive home healthcare services for patients",
    image: "/images/icon-home.png"
  }
];

// Logic to cycle styles to match the image:
// 0: Outline, 1: Grey Filled, 2: Outline, 3: Green Filled
const getCardStyle = (index: number) => {
  const pattern = index % 4;
  if (pattern === 0 || pattern === 2) return 'style-outline';
  if (pattern === 1) return 'style-filled-grey';
  if (pattern === 3) return 'style-filled-green';
  return 'style-outline';
};
</script>

<style lang="scss" scoped>
// Variables based on the image
$color-lime: #C1D82F; 
$color-grey: #7A7A7A; 
$color-dark-grey: #4A4A4A;
$color-white: #ffffff;

.service-card {
  border-radius: 25px;
  padding: 2rem;
  position: relative;
  transition: all 0.4s ease;
  overflow: hidden;
  border: 2px solid transparent; // Reserve space for border
  background: $color-white;
  cursor: pointer;
  min-height: 320px;

  // Hover Animation
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 30px rgba(0,0,0,0.1);
    
    .service-icon {
      transform: scale(1.1) rotate(5deg);
    }
  }

  // --- Typography ---
  .service-title {
    font-weight: 700;
    font-size: 1.5rem;
    margin-bottom: 1rem;
  }

  .service-desc {
    font-size: 0.95rem;
    line-height: 1.5;
    opacity: 0.9;
  }

  .service-icon {
    transition: transform 0.3s ease;
    object-fit: contain;
    // Filter to white if needed on colored backgrounds, handled in variants below
  }

  // --- Number Badge Styling ---
  .number-badge {
    position: absolute;
    bottom: -2px;
    right: -2px; // Align to corner
    width: 60px;
    height: 60px;
    background: $color-white;
    border-top-left-radius: 30px; // Creates the internal curve effect
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 1.2rem;
    z-index: 2;
    
    span {
      position: relative;
      z-index: 3;
    }

    // Decorate the badge to look like the cutout in the image
    &::before {
      content: '';
      position: absolute;
      top: -10px;
      left: -10px;
      right: 0;
      bottom: 0;
      z-index: -1;
      border-bottom-right-radius: 25px; // Matches card radius
    }
  }

  // --- VARIANTS ---

  // 1. Outline Style (White BG, Green Text)
  &.style-outline {
    border-color: rgba($color-lime, 0.5);
    
    .service-title { color: $color-lime; }
    .service-desc { color: $color-grey; }
    
    .number-badge {
      color: $color-lime;
      border-top: 2px solid rgba($color-lime, 0.5);
      border-left: 2px solid rgba($color-lime, 0.5);
      border-bottom-right-radius: 22px; // Match card
    }

    // Optional: Tint icon to lime if it's black
    .service-icon {
       filter: sepia(100%) hue-rotate(40deg) saturate(500%);
    }
  }

  // 2. Filled Grey Style
  &.style-filled-grey {
    background-color: $color-grey;
    color: $color-white;
    border-color: $color-grey;

    .service-title, .service-desc { color: $color-white; }

    .number-badge {
      color: $color-grey; // Number color matches card bg
      background: $color-white;
    }
    
    .service-icon {
      filter: brightness(0) invert(1); // Make icon white
    }
  }

  // 3. Filled Green Style
  &.style-filled-green {
    background-color: $color-lime;
    color: $color-white;
    border-color: $color-lime;

    .service-title, .service-desc { color: $color-white; }

    .number-badge {
      color: $color-lime;
      background: $color-white;
    }

    .service-icon {
      filter: brightness(0) invert(1); // Make icon white
    }
  }
}

// Swiper Pagination Customization
:deep(.swiper-pagination-bullet) {
  background: $color-grey;
  opacity: 0.5;
  &.swiper-pagination-bullet-active {
    background: $color-lime;
    opacity: 1;
  }
}
</style>