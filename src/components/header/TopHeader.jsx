import React from "react";
import { FaPhoneAlt } from "react-icons/fa"; // Ensure you're importing this correctly
import { MdEmail } from "react-icons/md";
import { FaRegAddressCard } from "react-icons/fa6";
import { FaSquareWhatsapp } from "react-icons/fa6";
export default function TopHeader() {
  return (
    <div className="container-fluid">
      <div className="row bgWarning">
        {/* Contact Phone */}
        <div className="col-md-4 text-center sofia-font text-white">
          <span>
            <FaPhoneAlt /> {/* Phone Icon */}
          </span>
          <a href="tel:7704936631" className="text-white ms-2 me-3 ">
            7704936631
          </a>

          <span>
            <FaSquareWhatsapp /> {/* WhatsApp Icon */}
          </span>
          <a
            href="https://wa.me/917704936631"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white ms-2"
          >
            7704936631
          </a>
        </div>


        {/* Email */}
        <div className="col-md-4 text-center sofia-font text-white">
          <span>
            <MdEmail />
          </span>{" "}
          Citywalkrugs@gmail.com
        </div>

        {/* Address */}
        <div className="col-md-4 text-center sofia-font text-white">
          <span>
            <FaRegAddressCard />
          </span>{" "}
          Gopiganj (221303), Bhadohi, u. p. (India)
        </div>
      </div>
    </div>
  );
}
