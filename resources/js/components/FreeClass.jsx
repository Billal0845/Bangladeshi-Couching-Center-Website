import React from "react";

function FreeClass() {
    const videos = [
        "https://www.youtube.com/embed/M_5Ub7a9-Nk?si=imwbMDxy4D1rDrxu",
        "https://www.youtube.com/embed/OCCsIVKIAaE?si=oXCudSBLRUul4nJj",
        "https://www.youtube.com/embed/yt53GmtyL6Q?si=ecVMTu_bhWV61EWu",
        "https://www.youtube.com/embed/OC4LvJz-2Zs?si=9ckmX_6SkS6BJAvz",
        "https://www.youtube.com/embed/05TSx1BbdDU?si=3LfxY-WN5CWdOXce",
    ];

    return (
        <div
            className="py-10 bg-gray-200"
            style={{ fontFamily: "Hind Siliguri, sans-serif" }}
        >
            <h1 className="text-4xl text-center font-bold text-gray-800 text-shadow-2xs">
                আমাদের কিছু ফ্রি ক্লাস দেখুন
            </h1>

            <div className="py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 p-10 gap-4">
                {videos.map((url, index) => (
                    <div
                        key={index}
                        className="rounded-lg p-4 transition-transform duration-300 ease-in-out hover:scale-105 cursor-pointer"
                    >
                        <div className="w-full aspect-video rounded-lg overflow-hidden shadow">
                            <iframe
                                src={url}
                                title={`YouTube video ${index}`}
                                className="w-full h-full"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default FreeClass;
