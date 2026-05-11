"use client";

import { cn } from "@/app/components/lib/utils";
import { getInspectionTypes } from "@/app/redux/features/inspection/inspectionThunk";
import { getServices } from "@/app/redux/features/service/serviceThunk";
import { useAppDispatch, useAppSelector } from "@/app/redux/hooks";
import { CarFront, CheckCheckIcon, LucideCheckSquare, SearchIcon, SparklesIcon, Square, User2 } from "lucide-react";
import React, { useEffect, useState } from "react";

const BookingForm = ({ onClose }: any) => {
    const [bookingStep, setBookingStep] = useState(1);
    const dispatch = useAppDispatch();
    const inspectionList = useAppSelector(state => state.inspection.inspectionList)
    const serviceList = useAppSelector(state => state.service.serviceList)
    const [selectedIds, setSelectedIds] = useState<any>([])

    useEffect(() => {
        if (bookingStep == 3) {
            dispatch(getInspectionTypes());
        }
        if(bookingStep == 2){
            dispatch(getServices());
        }
    }, [bookingStep]);



    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center">
            {/* BACKDROP */}
            <div
                onClick={() => onClose?.()}
                className="absolute inset-0 bg-black/70 backdrop-blur-md"
            />

            {/* MODAL */}
            <div
                className="
                relative z-10
                h-[100dvh]
                w-full
                max-w-7xl
                overflow-hidden
                rounded-none
                border border-white/10
                bg-[#070707]
                shadow-2xl shadow-violet-900/30

                sm:h-[95vh]
                sm:w-[96vw]
                sm:rounded-[40px]
                "
            >
                {/* CLOSE BUTTON */}


                <div className="flex gap-5 sm:flex-row sm:items-center  p-9 px-9 sticky z-50 border-t border-white/10 bg-[#0b0b0f]/95 backdrop-blur-xl">
                    <div className="w-fit rounded-2xl border border-violet-500/20 bg-violet-500/10 px-4 py-2">
                        <span className="text-sm text-zinc-400">
                            Step
                        </span>

                        <h3 className="text-xl text-violet-300">
                            {bookingStep}/4
                        </h3>
                    </div>
                    <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-violet-400">
                            Booking Workflow
                        </p>

                        <h2 className="mt-2 text-2xl sm:text-3xl">
                            New Vehicle Booking
                        </h2>
                    </div>


                    <button
                        onClick={() => onClose?.()}
                        className="
                    absolute right-4 top-4 z-50
                    flex h-10 w-10 items-center justify-center
                    rounded-xl border border-white/10
                    bg-black/40 text-lg text-white
                    transition-all hover:bg-red-500/20

                    sm:right-6 sm:top-6
                    sm:h-12 sm:w-12
                    sm:rounded-2xl
                    sm:text-xl
                    "
                    >
                        ✕
                    </button>
                </div>
                {/* SCROLLABLE CONTENT */}
                <div
                    className="
                    h-full overflow-y-auto
                    p-4 pb-40
                    sm:p-6
                    lg:p-10
                    "
                    style={{ WebkitOverflowScrolling: "touch" }}
                >
                    {/* HEADER */}
                    <div className="mb-8 rounded-3xl border border-white/10 bg-[#0b0b0f]/80 p-4 backdrop-blur-xl sm:p-5">

                        {/* STEPPER */}
                        <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-center">
                            {[
                                {
                                    step: 1,
                                    title: "Customer",
                                    icon: <User2/>,
                                },
                                {
                                    step: 2,
                                    title: "Vehicle",
                                    icon: <CarFront/>,
                                },
                                {
                                    step: 3,
                                    title: "Inspection",
                                    icon: <SearchIcon/>,
                                },
                                {
                                    step: 4,
                                    title: "Confirm",
                                    icon: <CheckCheckIcon/>,
                                },
                            ].map((item, index) => {
                                const active = bookingStep === item.step;
                                const completed = bookingStep > item.step;

                                return (
                                    <React.Fragment key={item.step}>
                                        <div className="flex items-center gap-3">
                                            <div
                                                className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition-all
                                                ${active
                                                        ? "border-violet-500 bg-violet-600 text-white"
                                                        : completed
                                                            ? "border-emerald-500 bg-emerald-500 text-white"
                                                            : "border-white/10 bg-white/5 text-zinc-400"
                                                    }`}
                                            >
                                                {completed
                                                    ? "✓"
                                                    : item.icon}
                                            </div>

                                            <div>
                                                <p
                                                    className={`text-sm font-medium ${active
                                                        ? "text-white"
                                                        : "text-zinc-500"
                                                        }`}
                                                >
                                                    {item.title}
                                                </p>
                                            </div>
                                        </div>

                                        {index !== 3 && (
                                            <div className="hidden md:block mx-4 h-[2px] flex-1 bg-white/10">
                                                <div
                                                    className={`h-full transition-all ${completed
                                                        ? "bg-emerald-500"
                                                        : "bg-violet-500"
                                                        }`}
                                                    style={{
                                                        width:
                                                            bookingStep >
                                                                item.step
                                                                ? "100%"
                                                                : "0%",
                                                    }}
                                                />
                                            </div>
                                        )}
                                    </React.Fragment>
                                );
                            })}
                        </div>
                    </div>

                    {/* STEP 1 */}
                    {bookingStep === 1 && (
                        <div className="grid gap-5 lg:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm text-zinc-400">
                                    Customer Name
                                </label>

                                <input
                                    placeholder="Enter customer name"
                                    className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none focus:border-violet-500"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm text-zinc-400">
                                    Phone Number
                                </label>

                                <input
                                    placeholder="+91 9876543210"
                                    className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none focus:border-violet-500"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm text-zinc-400">
                                    Email Address
                                </label>

                                <input
                                    placeholder="customer@email.com"
                                    className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none focus:border-violet-500"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm text-zinc-400">
                                    Lead Source
                                </label>

                                <select className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none focus:border-violet-500">
                                    <option>Website</option>
                                    <option>Instagram</option>
                                    <option>Walk-In</option>
                                    <option>Referral</option>
                                </select>
                            </div>
                        </div>
                    )}

                    {/* STEP 2 */}
                    {bookingStep === 2 && (
                        <div className="grid gap-5 lg:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm text-zinc-400">
                                    Vehicle Brand
                                </label>

                                <input
                                    placeholder="BMW"
                                    className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none focus:border-violet-500"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm text-zinc-400">
                                    Vehicle Model
                                </label>

                                <input
                                    placeholder="M4 Competition"
                                    className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none focus:border-violet-500"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm text-zinc-400">
                                    Vehicle Number
                                </label>

                                <input
                                    placeholder="DL 01 AB 1234"
                                    className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none focus:border-violet-500"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm text-zinc-400">
                                    Service Type
                                </label>

                                <select className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none focus:border-violet-500">
                                    {/* <option>Ceramic Coating</option>
                                    <option>Paint Correction</option>
                                    <option>PPF Installation</option>
                                    <option>Interior Detailing</option> */}
                                    <option value={""}>{"Select"}</option>
                                    {serviceList?.map((item: any) => {
                                        return <option value={item?.id}>{item?.name || "N/a"}</option>
                                    })}
                                </select>
                            </div>
                        </div>
                    )}

                    {/* STEP 3 */}
                    {bookingStep === 3 && (
                        <div className="rounded-3xl border border-white/10 bg-black/30 p-4 sm:p-8">
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <h3 className="text-2xl sm:text-3xl">
                                        Vehicle Inspection
                                    </h3>

                                    <p className="mt-2 text-zinc-400">
                                        Mark all visible damages before service.
                                    </p>
                                </div>

                                <div className="w-fit rounded-2xl bg-violet-600/20 px-4 py-2 text-sm text-violet-300">
                                    AI Inspection Ready
                                </div>
                            </div>

                            {/* Car Diagram */}
                            <div >
                                <div className="flex flex-col items-center">
                                    <div className="text-center">
                                        <div className="mt-3 text-5xl sm:text-7xl">
                                            <SparklesIcon/>
                                        </div>
                                    </div>

                                    <div
                                        className="
                                        mt-10
                                        grid
                                        grid-cols-1
                                        gap-4
                                        w-full
                                        sm:grid-cols-2
                                        xl:grid-cols-4
                                        "
                                    >
                                        {inspectionList.map((item: any) => (
                                            <label
                                                style={{ userSelect: 'none' }}
                                                onClick={() => {
                                                    setSelectedIds((prev: any[]) => {
                                                        const exists = prev.includes(item?.id);

                                                        if (exists) {
                                                            return prev.filter(id => id !== item?.id); // uncheck
                                                        } else {
                                                            return [...prev, item?.id]; // check
                                                        }
                                                    });
                                                }}
                                                key={item?.id}
                                                className={cn("group flex cursor-pointer items-center gap-4 rounded-2xl border border-white/10  bg-white/5 p-4 transition-all",
                                                    selectedIds?.includes(item?.id) ? "border-violet-500/40 bg-violet-600/10" : "")}
                                            >
                                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black/40 text-2xl">
                                                    {item?.icon}
                                                </div>

                                                <div className="flex-1">
                                                    <p className="font-medium">
                                                        {item.name}
                                                    </p>

                                                    <p className="text-xs text-zinc-500">
                                                        Mark if damaged
                                                    </p>
                                                </div>

                                                {/* <input
                                                    type="checkbox"
                                                    disabled
                                                    checked={selectedIds?.includes(item?.id)}
                                                    className="h-5 w-5 accent-violet-600"
                                                /> */}
                                                {selectedIds?.includes(item?.id) ? (
                                                    <LucideCheckSquare color={"#a684ff"} />
                                                ) : (
                                                    <Square />
                                                )}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Notes */}
                            <div className="mt-8">
                                <label className="mb-3 block text-sm text-zinc-400">
                                    Inspection Notes
                                </label>

                                <textarea
                                    rows={5}
                                    placeholder="Write detailed vehicle inspection notes..."
                                    className="w-full rounded-3xl border border-white/10 bg-black/40 px-5 py-4 outline-none focus:border-violet-500"
                                />
                            </div>
                        </div>
                    )}

                    {/* STEP 4 */}
                    {bookingStep === 4 && (
                        <div className="rounded-3xl border border-white/10 bg-black/30 p-4 sm:p-8">
                            <h2 className="text-2xl sm:text-3xl">
                                Review & Confirm
                            </h2>

                            <p className="mt-3 text-zinc-400">
                                Review booking details before saving.
                            </p>

                            <div className="mt-8 grid gap-5 lg:grid-cols-3">
                                {[
                                    "Customer Details Completed",
                                    "Vehicle Information Added",
                                    "Inspection Checklist Completed",
                                ].map((item) => (
                                    <div
                                        key={item}
                                        className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-5"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20">
                                                <CheckCheckIcon/>
                                            </div>

                                            <div>
                                                <p className="font-medium">
                                                    {item}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    <div style={{ height: 250, paddingBottom: 100 }}></div>
                </div>

                {/* FOOTER */}

                {/* FOOTER */}
                <div className="sticky bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-[#0b0b0f]/95 backdrop-blur-xl">
                    <div className="flex items-center justify-between gap-3 p-3 sm:p-4 md:p-6">
                        {bookingStep === 4 ? (
                            <>
                                <button
                                    onClick={() =>
                                        setBookingStep((prev: any) => prev - 1)
                                    }
                                    className="
                    rounded-xl sm:rounded-2xl
                    border border-white/10
                    bg-black/40

                     px-3 py-2 text-xs
                        sm:px-5 sm:py-3 sm:text-sm
                        lg:px-8 lg:py-4 lg:text-base

                    whitespace-nowrap
                    disabled:opacity-40
                    "
                                >
                                    Previous
                                </button>

                                <div className="flex items-center gap-2 sm:gap-3">
                                    <button
                                        className="
                        rounded-xl sm:rounded-2xl
                        border border-white/10
                        bg-black/40
                        font-semibold hover:bg-white/10

                        px-3 py-2 text-xs
                        sm:px-5 sm:py-3 sm:text-sm
                        lg:px-8 lg:py-4 lg:text-base

                        whitespace-nowrap
                        "
                                    >
                                        Generate PDF
                                    </button>

                                    <button
                                        className="
                        rounded-xl sm:rounded-2xl
                        bg-violet-600
                        font-semibold
                        shadow-lg shadow-violet-600/30
                        hover:bg-violet-500

                        px-3 py-2 text-xs
                        sm:px-5 sm:py-3 sm:text-sm
                        lg:px-8 lg:py-4 lg:text-base

                        whitespace-nowrap
                        "
                                    >
                                        Save Booking
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <button
                                    disabled={bookingStep === 1}
                                    onClick={() =>
                                        setBookingStep((prev: any) => prev - 1)
                                    }
                                    className="
                    rounded-xl sm:rounded-2xl
                    border border-white/10
                    bg-black/40

                    px-4 py-2 text-sm
                    sm:px-6 sm:py-3 sm:text-base
                    lg:px-8 lg:py-4

                    whitespace-nowrap
                    disabled:opacity-40
                    "
                                >
                                    Previous
                                </button>

                                <button
                                    disabled={bookingStep === 4}
                                    onClick={() =>
                                        setBookingStep((prev: any) => prev + 1)
                                    }
                                    className="
                    rounded-xl sm:rounded-2xl
                    bg-violet-600
                    font-semibold
                    shadow-lg shadow-violet-600/30
                    disabled:opacity-40

                    px-4 py-2 text-sm
                    sm:px-6 sm:py-3 sm:text-base
                    lg:px-8 lg:py-4

                    whitespace-nowrap
                    "
                                >
                                    Next Step
                                </button>
                            </>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default BookingForm;