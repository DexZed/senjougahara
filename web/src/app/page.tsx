import Image from "next/image";

export default function Home() {
  return (
    <section>
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-5xl font-bold">Hello there</h1>
            <p className="py-6">
              Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
              quasi. In deleniti eaque aut repudiandae et a id nisi.
            </p>
            <button className="btn bg-[#C0C0C0] text-black hover:bg-[#E0E0E0]">Get Started</button>
          </div>
        </div>
      </div>
    </section>
  );
}
