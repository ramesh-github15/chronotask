export default function Hero() {
    return (
        <section className="relative mx-auto mt-12 max-w-6xl rounded-[36px]
            bg-[radial-gradient(circle_at_1px_1px,#e5e7eb_1px,transparent_0)]
            [background-size:20px_20px]
            bg-white p-24 text-center shadow-[0_20px_50px_rgba(0,0,0,0.12)]">

            {/* Floating cards */}
            <div className="absolute left-14 top-24 -rotate-6 
                bg-[#ffef8a] px-5 py-4 rounded-xl 
                shadow-[0_10px_25px_rgba(0,0,0,0.2)]
                text-sm font-medium text-black">
                Take notes to keep<br />track of ideas
            </div>
            <div className="absolute right-20 top-28 rotate-6 
                bg-white/80 backdrop-blur-md 
                px-5 py-3 rounded-xl 
                shadow-[0_10px_30px_rgba(0,0,0,0.15)]
                text-sm text-black">
                ⏱ Reminders
            </div>

            {/* Center icon */}
            <div className="mx-auto mb-8 w-16 h-16 rounded-2xl 
                                    bg-gray-100 shadow-inner flex items-center justify-center shadow-[0_10px_25px_rgba(0,0,0,0.2)]" >
                <div className="grid grid-cols-2 gap-1">
                    <span className="w-2 h-2 bg-blue-500 rounded-full" />
                    <span className="w-2 h-2 bg-black rounded-full" />
                    <span className="w-2 h-2 bg-black rounded-full" />
                    <span className="w-2 h-2 bg-blue-500 rounded-full" />
                </div>
            </div>

            <h1 className="text-[56px] font-semibold leading-tight">
                <span className="text-gray-300 font-medium">
                    Think, plan, and track
                </span>
                <br />
                <span className="text-gray-800">
                    all in one place
                </span>
            </h1>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto">
                Efficiently manage your tasks and boost productivity.
            </p>

            <button className="mt-10 bg-blue-600 hover:bg-blue-700 
                transition text-white px-8 py-3 rounded-xl 
                shadow-lg font-medium">
                Get free demo
            </button>

            {/* Bottom Right – Integrations */}
            <div className="absolute bottom-16 right-20 
                    bg-white rounded-2xl p-5 
                    shadow-[0_15px_40px_rgba(0,0,0,0.18)]">
                <p className="text-sm font-medium mb-3">100+ integrations</p>

                <div className="flex gap-3">
                    <img src="/images/gmail.svg" className="w-10 h-10" />
                    <img src="/images/slack.svg" className="w-10 h-10" />
                    <img src="/images/calendar.svg" className="w-10 h-10" />
                </div>
            </div>

            {/* Bottom Left – Tasks */}
            <div className="absolute bottom-20 left-20 
                        bg-white rounded-2xl p-5 w-60
                        shadow-[0_15px_40px_rgba(0,0,0,0.18)]">

                <p className="text-sm font-semibold mb-3">
                    Today’s tasks
                </p>

                <div className="space-y-3 text-xs">
                    <div>
                        <p>Create campaign</p>
                        <div className="h-2 bg-gray-200 rounded-full">
                            <div className="h-2 w-[70%] bg-blue-500 rounded-full"></div>
                        </div>
                    </div>

                    <div>
                        <p>Design UI</p>
                        <div className="h-2 bg-gray-200 rounded-full">
                            <div className="h-2 w-[40%] bg-green-500 rounded-full"></div>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
}
