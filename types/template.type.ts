

import data from "@/data/template.json"

const templateData = data.categories.WedBliss.sections

export const SiteData = data.common.site;
export const SwiperAccessibility = data.common.swiperAccessibility;

export const HeaderData = templateData.Header.variants.WedBlissHeader2;
export const FooterData = data.common.Footer;
export type FooterDataType = typeof FooterData;

export const HeroData = templateData.Hero.variants.WedBlissHero2;
export const AboutData = templateData.AboutUs.variants.WedBlissAboutUs2;
export const ServicesData = templateData.Services.variants.WedBlissServices2;
export const OurTeamData = templateData.OurTeam.variants.WedBlissOurTeam2;


export const GalleryData = templateData.Gallery.variants.WedBlissGallery2;
export const TestimonialData = templateData.Testimonials.variants.WedBlissTestimonials2;
export const FaqData = templateData.Faq.variants.WedBlissFaq2;
export const ContactData = templateData.Contact.variants.WedBlissContact2;

export type headerDataType = typeof HeaderData;
export type heroDataType = typeof HeroData;
export type aboutDataType = typeof AboutData;
export type ServicesDataType = typeof ServicesData;
export type OurTeamDataType = typeof OurTeamData;


export type GalleryDataType = typeof GalleryData;
export type TestimonialDataType = typeof TestimonialData;
export type FaqDataType = typeof FaqData;
export type ContactDataType = typeof ContactData;
