import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import AttSoftware from './products/AttSoftware';
import BateriaNimh from './products/BateriaNimh';
import BateriaPrincipal from './products/BateriaPrincipal';
import CabosAltaT from './products/CabosAltaTensao';
import SistemaResfriamento from './products/SistemaResfriamento';

export default function ProductsCarousel() {
  return (
    <section id="products" className="py-20 bg-gray-50 text-slate-800 text-center">
      <h2 className="text-2xl font-bold mb-10 italic text-slate-700">PRODUTOS</h2>
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        className="max-w-xl mx-auto"
      >
        <SwiperSlide>
          <BateriaPrincipal />
        </SwiperSlide>
        <SwiperSlide>
          <BateriaNimh />
        </SwiperSlide>
        <SwiperSlide>
          <SistemaResfriamento />
        </SwiperSlide>
        <SwiperSlide>
          <CabosAltaT />
        </SwiperSlide>
        <SwiperSlide>
          <AttSoftware />
        </SwiperSlide>
      </Swiper>
    </section>
  );
}
