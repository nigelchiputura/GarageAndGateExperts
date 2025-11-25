"use strict";

import { getImage } from "./utilities.js";
import { reverse } from "./utilities.js";
import { createListitem } from "./utilities.js";

const generalTemplate = document.getElementById("template");
const teamItemTemplate = document.getElementById("team-item-template");

const servicesContainer = document.getElementById("service-container");
const aboutItemContainerRight = document.getElementById(
  "about-item-container-right"
);
const aboutItemContainerLeft = document.getElementById(
  "about-item-container-left"
);
const teamItemContainer = document.getElementById("team-item-container");

const servicesTemplate = document.getElementById("services-template");

function generateTemplate(
  containerElement,
  contentDivClasses,
  fontawesomeClassType,
  fontawesomeIconType,
  heading,
  description,
  itemlist = null,
  imagePath = null,
  additionalInfo1 = null,
  additionalInfo2 = null
) {
  const clonedElement = generalTemplate.content.cloneNode(true);

  let contentDiv = clonedElement.getElementById("content-div");
  for (let i = 0; i < contentDivClasses.length; i++) {
    contentDiv.classList.add(contentDivClasses[i]);
  }

  if (imagePath) {
    contentDiv.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.8)), url('${getImage(
      imagePath
    )}')`;
  }

  clonedElement
    .getElementById("icon")
    .classList.add(fontawesomeClassType, fontawesomeIconType);
  clonedElement.querySelector("h2").textContent = heading;

  let serviceDescription = clonedElement.querySelector(".p1");
  serviceDescription.textContent = description;

  if (itemlist) {
    let list = clonedElement.querySelector("ul");
    for (let i = 0; i < itemlist.length; i++) {
      createListitem(list, itemlist[i]);
    }
  }

  let additionalParagraph1 = clonedElement.querySelector(".p2");
  let additionalParagraph2 = clonedElement.querySelector(".p3");

  if (additionalInfo1) {
    additionalParagraph1.textContent = additionalInfo1;
  } else {
    additionalParagraph1.style.display = "none";
  }

  if (additionalInfo2) {
    additionalParagraph2.textContent = additionalInfo2;
  } else {
    additionalParagraph2.style.display = "none";
  }

  containerElement.append(clonedElement);
}

function generateTeamItemTemplate(
  imgPath,
  name,
  role,
  facebookLink = "#",
  instagramLink = "#",
  twitterLink = "#"
) {
  const clonedElement = teamItemTemplate.content.cloneNode(true);

  let teamImg = clonedElement.querySelector(".team-img");
  teamImg.querySelector("img").setAttribute("src", getImage(imgPath));

  let teamIconLinks = teamImg.querySelectorAll("a");
  teamIconLinks.forEach((link) => {
    let linkType = link.getAttribute("id");
    if (linkType === "facebook") {
      link.setAttribute("href", facebookLink);
    } else if (linkType === "instagram") {
      link.setAttribute("href", instagramLink);
    } else {
      link.setAttribute("href", twitterLink);
    }
  });

  let teamName = teamImg.querySelector("h3");
  let teamRole = teamImg.querySelector("span");

  teamName.textContent = name;
  teamRole.textContent = role;

  teamItemContainer.append(clonedElement);
}

function generateService(
  fontawesomeClassType,
  fontawesomeIconType,
  name,
  tagline,
  descriptions,
  img,
  link = "#"
) {
  const clonedElement = servicesTemplate.content.cloneNode(true);

  clonedElement
    .getElementById("icon")
    .classList.add(fontawesomeClassType, fontawesomeIconType);
  clonedElement.getElementById("name").textContent = name;
  clonedElement.getElementById("tagline").textContent = tagline;

  let descriptionsContainer = clonedElement.getElementById(
    "service-description"
  );
  for (let i = 0; i < descriptions.length; i++) {
    let listItem = document.createElement("li");
    listItem.textContent = descriptions[i];
    descriptionsContainer.append(listItem);
  }

  let serviceBtn = clonedElement.getElementById("service-btn");
  serviceBtn.setAttribute("href", link);

  let serviceImage = clonedElement.getElementById("service-img");
  serviceImage.setAttribute("src", img);

  servicesContainer.append(clonedElement);
}

// generateTeamItemTemplate(
//   "profile (2).jpg",
//   "Nigel Chiputura",
//   "Backend Developer"
// );

generateTemplate(
  servicesContainer,
  ["detail-item"],
  "fas",
  "fa-warehouse",
  "Gate Installation & Automation",
  "We supply and install high-quality sliding and swing gates for residential, commercial, and industrial properties. Whether you need a manual setup or a fully automated solution with remote access, our team ensures secure, durable, and smoothly functioning gates that fit your space and needs."
);

generateTemplate(
  servicesContainer,
  ["detail-item"],
  "fas",
  "fa-volume-control-phone",
  "Intercom & Access Control Systems  ",
  "Our intercom systems make communication and access management easy and secure. We install wired or wireless systems that allow you to monitor and control who enters your property — perfect for homes, offices, and apartment complexes looking to boost security and convenience."
);

generateTemplate(
  servicesContainer,
  ["detail-item"],
  "fas",
  "fa-fingerprint",
  "Biometric & Fingerprint Setup",
  "Take your security up a notch with our biometric and fingerprint systems. Ideal for schools, offices, and restricted areas, these systems provide fast, reliable access control and time-tracking capabilities, helping you manage access with modern, tamper-proof technology."
);

// generateTemplate(
//   featureItemContainer,
//   ["feature-item"],
//   "fas",
//   "fa-tablet-alt",
//   "Responsive Design",
//   "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Illo, laudantium?Omnis perferendis laborum dicta sint asperiores eos exercitationem incidunt eaque amet at atque, facere, quibusdam eum tenetur rem numquam maxime."
// );

// generateTemplate(
//   featureItemContainer,
//   ["feature-item"],
//   "fas",
//   "fa-clone",
//   "Retina Ready",
//   "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Illo, laudantium?Omnis perferendis laborum dicta sint asperiores eos exercitationem incidunt eaque amet at atque, facere, quibusdam eum tenetur rem numquam maxime."
// );

// About Content

generateTemplate(
  aboutItemContainerRight,
  ["about-item"],
  "fas",
  "fa-book-open",
  "Our Story",
  "Garage & Gate Experts was founded in Cape Town, South Africa, by a passionate and innovative young entrepreneur. Driven by a strong work ethic and a vision to bring reliable technical solutions to homes and businesses, he built the business from the ground up.",
  [],
  "",
  "What began as a response to the lack of the job market quickly grew into a trusted name in gate automation, intercom systems, and security installations. With hands-on experience and a genuine love for technology, he continues to lead the business with creativity, determination, and a commitment to quality",
  "At Garage & Gate Experts, we’re not just solving technical problems — we’re building smarter, safer spaces."
);

generateTemplate(
  aboutItemContainerLeft,
  ["about-item"],
  "fas",
  "fa-lightbulb",
  "Our Mission",
  "To provide affordable, secure, and professional technical solutions that protect and simplify everyday life for homes and businesses. We’re committed to delivering quality service, using proven technology, and building lasting relationships with our clients."
);

generateTemplate(
  aboutItemContainerLeft,
  ["about-item"],
  "fas",
  "fa-star",
  "Why Choose Us",
  "",
  [
    "Skilled, honest technicians",
    "Local & Reliable",
    "Personalized service",
    " Custom Solutions",
    " Affordable Pricing",
  ]
);

// fetch("data.json")
//   .then((response) => response.json())
//   .then((data) => {
//     const services = data.services;

//     for (let i = 0; i < services.length; i++) {
//       const service = services[i];
//       const serviceSlug = service.slug;
//       generateService(
//         service.icons[0],
//         service.icons[1],
//         service.name,
//         service.tagline,
//         service.descriptions,
//         getImage(service.illustration_image),
//         reverse("pages/service.html", "service", serviceSlug)
//       );
//     }
//   });
