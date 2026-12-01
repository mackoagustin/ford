import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import FordProVehicleCard from '../ForProVehicleCard/FordProVehicleCard';
import useIsMobile from "../../hook/useIsMobile";
import styles from "./FordProVehicleSlider.module.css";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";

const VehicleRow = ({ vehicles, onOpen }) => {
  const isMobile = useIsMobile();

  if (!vehicles || vehicles.length === 0) return null;

  if (isMobile) {
    return (
      <Swiper
        modules={[Pagination]}
        spaceBetween={16}
        slidesPerView={1.08}
        pagination={{ clickable: true }}
        className={styles.wraperSwiper}
      >
        {vehicles.map((item) => (
          <SwiperSlide key={item.id} className={styles.slide}>
            <FordProVehicleCard item={item} onOpen={onOpen} />
          </SwiperSlide>
        ))}
      </Swiper>
    );
  }

  return (
    <div className={styles.flex}>
      {vehicles.map((item) => (
        <FordProVehicleCard key={item.id} item={item} onOpen={onOpen} />
      ))}
    </div>
  );
};

const FordProVehicleSlider = ({ data, groups, onOpen }) => {
  if (groups && groups.length > 0) {
    return (
      <div className={styles.groups}>
        {groups.map((group) => (
          <div key={group.id} className={styles.group}>
            <h3 className={`H3 ${styles.groupTitle}`}>{group.title}</h3>
            <VehicleRow vehicles={group.vehicles} onOpen={onOpen} />
          </div>
        ))}
      </div>
    );
  }

  if (!data || data.length === 0) {
    return <div>No hay vehículos Ford Pro para mostrar.</div>;
  }

  return <VehicleRow vehicles={data} onOpen={onOpen} />;
};

export default FordProVehicleSlider;
