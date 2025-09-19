export default function ContactSection() {
  return (
    <section className="relative flex flex-col py-[70px] bg-[#4DF687] text-[#0E2E28]">
      <div className="container mx-auto px-6">
        {/* Título */}
        <div>
          <h2 className="text-[3.5rem] font-normal">Let's get</h2>
        </div>
      </div>

      {/* Formulario */}
      <div className="container mx-auto px-6 py-8">
        <form className="max-w-5xl mx-auto mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[#0E1E2E]">
          {/* Name */}
          <input
            type="text"
            placeholder="Name"
            className="bg-white border border-white rounded-md px-6 h-[60px] font-medium text-base w-full"
          />

          {/* Message */}
          <textarea
            placeholder="Message"
            className="bg-white border border-white rounded-md px-6 py-5 font-medium text-base w-full min-h-[230px] resize-none sm:row-span-2"
          ></textarea>

          {/* Email */}
          <input
            type="email"
            placeholder="E-mail"
            className="bg-white border border-white rounded-md px-6 h-[60px] font-medium text-base w-full"
          />

          {/* Botón */}
          <button
            type="submit"
            className="sm:col-span-2 bg-[#0E1E2E] text-white font-medium h-[60px] rounded-md"
          >
            Send message
          </button>
        </form>

        {/* Redes Sociales */}
        <div className="mt-10">
          <h3 className="text-xl font-semibold">Our Links</h3>
          <ul className="flex flex-col gap-4 mt-4 text-[#0E1E2E]">
            <li>
              {/* <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                Linkedin
              </a> */}
            </li>
            <li>
              <a href="mailto:contact@rouv.com.mx" className="underline">
                contact@rouv.com.mx
              </a>
            </li>
            <li>
              <a
                href="https://calendly.com/valentin-ruiz-codeworks/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                Schedule a call
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Texto final */}
      <div className="container mx-auto px-6 text-right mt-10">
        <h2 className="text-[3.5rem] font-normal">connected</h2>
      </div>
    </section>
  );
}
