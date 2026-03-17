'use client';

import Image from 'next/image';
import { useState } from 'react';

import Accordion from '@/components/Accordion';
import Button from '@/components/Button';
import Reveal from '@/components/common/ScrollAnimation';
import Title from '@/components/common/Title';

import { whoWeAreData } from '@/data/whoWeAreData';

const WhoWeAreHomeOne = () => {

  const [openAccordion, setOpenAccordion] = useState(0);

  const toggleAccordion = (index) => {
    if (openAccordion === index) {
      return setOpenAccordion(null);
    }
    setOpenAccordion(index);
  };

  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="container">

        {/* TITLE */}
        <Title
          subTitle="WHO WE ARE"
          title="We Build Powerful Software, Websites & AI Solutions for Modern Businesses"
          primary={true}
          titleBlack={false}
          classNames="justify-start"
        />

        <div className="grid lg:grid-cols-2 lg:gap-24 gap-10 items-center">

          {/* LEFT IMAGES */}
          <div className="w-full relative">

            {whoWeAreData?.images?.map((img, i) => (
              <Reveal from={100} key={i}>
                <div
                  className={`image ${
                    i === 1 ? 'absolute bottom-0 left-1/3' : ''
                  }`}
                >
                  <Image
                    src={img}
                    alt="About Company"
                    className={`w-full h-full object-cover rounded-lg border border-gray-200 ${
                      i === 0 ? 'min-h-[520px]' : 'h-[280px]'
                    }`}
                    width={550}
                    height={550}
                    priority
                  />
                </div>
              </Reveal>
            ))}

            {/* EXPERIENCE BOX */}
            <div className="flex items-center gap-2 md:w-fit w-[70%] py-4 px-6 bg-primary absolute bottom-5 left-1/2 -translate-x-1/2 text-white rounded-md shadow-lg">

              <h2 className="text-5xl font-bold">8+</h2>

              <p className="text-xl leading-5">
                Years of <br /> Experience
              </p>

            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div>

            {/* ACCORDION */}
            <ul className="space-y-6">

              {whoWeAreData?.topics?.map((item, i) => (

                <li key={i}>
                  <Accordion
                    item={item}
                    open={openAccordion === i}
                    toggle={() => toggleAccordion(i)}
                  />
                </li>

              ))}

            </ul>


            {/* BUTTONS */}
            <div className="flex sm:items-center flex-col sm:flex-row gap-6 mt-12">

              <Button
                text="OUR SERVICES"
                link="/services"
                primary={true}
              />

              <Button
                text="CONTACT US"
                link="/contact"
                primary={false}
              />

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default WhoWeAreHomeOne;