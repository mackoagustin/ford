// src/pages/FordPro.jsx
import React, { useState } from 'react';
import BannerFordPro from '../components/BannerFordPro/BannerFordPro';
import Seo from '../components/Seo/Seo';
import FordProVehicleSlider from '../components/FordProVehicleSlider/FordProVehicleSlider';
import FordProFinanceCard from '../components/FordProFinanceCard/FordProFinanceCard';
import FordProFleetBanner from '../components/FordProFleetBanner/FordProFleetBanner';
import FordProRubroCard from '../components/FordProRubroCard/FordProRubroCard';
import FordProPosventa from '../components/FordProPosventa/FordProPosventa';
import Accordion from '../components/Accordion/Accordion';
import style from './FordPro.module.css';
import fordProData from '../data/fordPro.json';
import Form from '../components/Form/Form';
import Footer from '../components/Footer/Footer';

function FordPro() {
  const {
    finance,
    fleet,
    vehiclesSection,
    vehicleGroups,
    rubros,
    posventa,
    faq,
  } = fordProData;

  const [lead, setLead] = useState({ source: "", vehicle: "", tick: 0 });

  const openForm = (source, vehicle = "") => {
    setLead({ source, vehicle, tick: Date.now() });
    document.getElementById("contacto")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const vehicleOptions = [
    { value: "asesoramiento", label: "Todavía no sé, quiero asesoramiento" },
    ...vehicleGroups.flatMap((group) =>
      group.vehicles.map((vehicle) => ({
        value: vehicle.id,
        label: vehicle.title.replace(/\n/g, " "),
      }))
    ),
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <div className={style.page}>
      <Seo
        title="Ford Pro | Transit y Ranger XL para empresas | Auto Special"
        description="Vehículos Ford Pro para tu empresa en Auto Special, concesionario oficial Ford. Leasing, financiación y condiciones para flotas. Cotizá Transit y Ranger XL."
        jsonLd={faqJsonLd}
      />
      <BannerFordPro onOpen={openForm} />

      <div className={style.introStrip}>
        <p className={`body-1-16 text-color-dark text-center ${style.introText}`}>
          <span className={`text-color-secondary ${style.introBold}`}>Ford Pro</span>
          <span className={style.introDesktop}>
            {' '}es la división de vehículos comerciales de Ford:<br />
            vehículos, financiación, conectividad y posventa pensados para{' '}
          </span>
          <span className={style.introMobile}>
            {' '}es la división de vehículos comerciales de Ford:<br />
            vehículos, financiación, conectividad<br />
            y posventa pensados para<br />
          </span>
          <span className={style.introBold}>que tu negocio no se detenga</span>
          <span>.</span>
        </p>
      </div>

      <div className={style.wraperBody}>
        <section id="financiacion" className={`${style.section} ${style["px-16"]}`}>
          <div className={style.sectionHeader}>
            <h2 className="H2" style={{paddingBottom: '2px'}}>
              {finance.title}{' '}
              <span className="text-color-secondary">{finance.titleAccent}</span>
            </h2>
            <p className="body-1-16 text-color-neutral-500">{finance.subtitle}</p>
          </div>
          <div className={style.financeGrid}>
            {finance.items.map((item) => (
              <FordProFinanceCard key={item.id} data={item} onOpen={openForm} />
            ))}
          </div>
          <p className={`body-1-12 text-color-neutral-600 ${style.disclaimer}`}>{finance.disclaimer}</p>
        </section>
       
        <div className={`${style["px-16"]} ${style.fleetWrap}`}>
          <FordProFleetBanner data={fleet} onOpen={openForm} />
        </div>

        <section id="modelos" className={`${style.section} ${style["px-16"]}`}>
          <div className={style.sectionHeader}>
          <h2 className="H2" style={{paddingBottom: '2px'}}>
              {vehiclesSection.title}{' '}
              <span className="text-color-secondary">{vehiclesSection.titleAccent}</span>
            </h2>
            <p className="body-1-16 text-color-neutral-500">{vehiclesSection.subtitle}</p>
          </div>
          <FordProVehicleSlider groups={vehicleGroups} onOpen={openForm} />
        </section>

        <section className={`${style.section} ${style["px-16"]}`}>
          <div className={style.sectionHeader}>
            <h2 className="H2"style={{paddingBottom: '2px'}}>
              {rubros.title}{' '}
              <span className="text-color-secondary">{rubros.titleAccent}</span>
            </h2>
          </div>
          <div className={style.rubroGrid}>
            {rubros.items.map((item) => (
              <FordProRubroCard key={item.id} data={item} onOpen={openForm} />
            ))}
          </div>
        </section>
      </div>
      
      <section className={`${style.section} `}>
      <FordProPosventa data={posventa} onOpen={openForm} />
      </section>
     

      <section id="preguntas-frecuentes" className={style.faqSection}>
        <div className={style.faqInner}>
          <h2 className="H2">Preguntas frecuentes</h2>
          <div className={style.wraperAccordion}>
            {faq.map((item, index) => (
              <Accordion
                key={index}
                question={item.question}
                answer={item.answer}
                variant={index === 0 ? 'parent' : 'child'}
              />
            ))}
          </div>
        </div>
      </section>

      <div className={style.wraperForm} id="contacto">
        <div className={style.formHeader}>
          <h2 className="H2 text-color-dark" style={{paddingBottom: '2px'}}>
            Hablá con un asesor de
            <span className="text-color-secondary"> Ford Pro</span>
          </h2>
          <p className="body-1-16 text-color-neutral-500">
            Dejanos tus datos y te contactamos a la brevedad.
          </p>
        </div>
        <Form
          origen="WEB AUTOSPECIAL"
          suborigen="Ford Pro"
          showCuit={false}
          onlyFordProVehicles={true}
          layout="fordPro"
          customVehicleOptions={vehicleOptions}
          defaultVehicle={lead.vehicle}
          vehicleTick={lead.tick}
          leadSource={lead.source}
          submitText="Enviar consulta"
        />
      </div>

      <div className={style.footerWrap}>
        <Footer />
      </div>
    </div>
  );
}

export default FordPro;
