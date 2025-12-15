const Content = () => {
  return (
    <section className="w-full px-10 py-20 grid grid-cols-1 md:grid-cols-2 gap-20">
      <div>
        <h1 className="text-6xl text-slate-700 font-bold leading-tight">Let’s get in touch</h1>
        <h2 className="mt-10 font-semibold text-xl text-slate-700">Contact me directly!</h2>
        <div className="mt-6 space-y-3 text-lg text-gray-700">
          <p><strong>Phone:</strong> +91 8754505962</p>
          <p><strong>Email:</strong> durgatharshini11@gmail.com</p>
          <p><strong>Address:</strong> Rajesh nagar 4th main road Pallikarani Chennai-600100</p>
        </div>
      </div>
      <div>
      <h3 className="font-medium text-gray-700 mb-6">
        Have a question? or want to work together?<br/>
        Drop a message I'll respond soon.<br/>
      </h3>
      <div className="bg-slate-950 text-slate-100 p-6 rounded-xl shadow-lg">
        <h3 className="text-2xl mb-4">Let's talk about your idea</h3>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full p-3 border rounded bg-transparent"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded bg-transparent"
          />
          <textarea
            placeholder="Message"
            rows={4}
            className="w-full p-3 border rounded bg-transparent"
          ></textarea>
          <button className="px-6 py-3 bg-white text-black rounded hover:bg-gray-200">
            Submit
          </button>
        </form>
      </div>
      </div>

    </section>
  );
}
export default Content;
