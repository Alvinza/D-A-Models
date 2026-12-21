import React from "react";
import Title from "./Title";
import GridComplexExample from "./GridComplexExample";
import Slider from "./Slider";

function Apply() {
  return (
    <div className="container mx-auto mt-24 md:mt-32 px-4 overflow-hidden">
      {/* Reusable Title component for consistent page headers */}
      <Title title={"Apply"} />
      {/* Section providing instructions and context for applicants */}
  <div className="applyText text-center container mx-auto max-w-3xl px-4 mt-8 space-y-6">

  <p className="text-gray-600 leading-8 text-base md:text-lg">
    At D&A, we celebrate diversity and wholeheartedly support the global
    movement for inclusion. We believe everyone deserves an opportunity
    to shine, regardless of height, age, gender, race, or size.
  </p>

  <p className="text-gray-600 leading-8 text-base md:text-lg">
    If you believe you have what it takes, complete the application form
    below and upload your images following the examples provided.
    Tell us a little about yourself — we can't wait to get to know you!
  </p>

  <p className="text-gray-600 leading-8 text-base md:text-lg">
    Are you a local or international model? Send your portfolio or
    relevant material to:
    <a
      href="mailto:modelsearch@damodels.co.za"
      className="block mt-2 font-semibold text-black hover:text-gray-500 transition-colors"
    >
      modelsearch@damodels.co.za
    </a>
  </p>

  <p className="font-semibold text-lg tracking-wide text-black">
    Good luck with your application!
  </p>

 </div>
      </div>
      {/* Grid component to display application form  */}
     <div className="container mx-auto max-w-5xl px-4 mt-16 md:mt-20">

  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 md:p-10">

    <GridComplexExample />

  </div>

</div>
      {/* Slider section showcasing dynamic content  */}
      <div className="slider p-4 md:p-10 lg:p-20 mt-14">
        <Slider />
      </div>
    </div>
  );
}

export default Apply;
