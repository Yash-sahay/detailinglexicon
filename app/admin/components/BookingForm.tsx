
"use client";

import { generateBookingPDF } from "@/app/components/lib/appFunctions";
import { cn } from "@/app/components/lib/utils";
import { updateBookingForm } from "@/app/redux/features/bookings/bookingsSlice";
import {
    createBooking,
    getBooking,
} from "@/app/redux/features/bookings/bookingsThunk";
import { getInspectionTypes } from "@/app/redux/features/inspection/inspectionThunk";
import { getServices } from "@/app/redux/features/service/serviceThunk";
import { useAppDispatch, useAppSelector } from "@/app/redux/hooks";
import {
    CarFront,
    CheckCheckIcon,
    LucideCheckSquare,
    SearchIcon,
    SparklesIcon,
    Square,
    User2,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

const BookingForm = ({ onClose }: any) => {
    const [bookingStep, setBookingStep] = useState(1);
    const [errors, setErrors] = useState<any>({});

    const dispatch = useAppDispatch();

    const inspectionList = useAppSelector(
        (state) => state.inspection.inspectionList
    );

    const serviceList = useAppSelector(
        (state) => state.service.serviceList
    );

    const bookingFormData = useAppSelector(
        (state) => state.bookings.bookingFormData
    );

    const loading = useAppSelector(
        (state) => state.bookings.loading
    );

    const selectedIds: any[] =
        bookingFormData?.inspection_list || [];

    useEffect(() => {
        if (bookingStep === 3) {
            dispatch(getInspectionTypes());
        }

        if (bookingStep === 2) {
            dispatch(getServices());
        }
    }, [bookingStep]);

    // =========================
    // VALIDATIONS
    // =========================

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const phoneRegex =
        /^[6-9]\d{9}$/;

    const vehicleNumberRegex =
        /^[A-Z]{2}\s?\d{1,2}\s?[A-Z]{1,2}\s?\d{4}$/i;

    const validateStep = () => {
        let newErrors: any = {};

        // STEP 1
        if (bookingStep === 1) {
            if (
                !bookingFormData?.customer_name?.trim()
            ) {
                newErrors.customer_name =
                    "Customer name is required";
            }

            if (
                !bookingFormData?.phone_number?.trim()
            ) {
                newErrors.phone_number =
                    "Phone number is required";
            } else if (
                !phoneRegex.test(
                    bookingFormData.phone_number
                )
            ) {
                newErrors.phone_number =
                    "Enter valid 10 digit phone number";
            }


            // EMAIL (OPTIONAL BUT VALIDATED IF FILLED)
            if (
                bookingFormData?.email_address?.trim() &&
                !emailRegex.test(
                    bookingFormData.email_address
                )
            ) {
                newErrors.email_address =
                    "Enter valid email address";
            }




            if (
                !bookingFormData?.lead_source
            ) {
                newErrors.lead_source =
                    "Lead source is required";
            }
        }

        // STEP 2
        if (bookingStep === 2) {
            if (
                !bookingFormData?.vehicle_brand?.trim()
            ) {
                newErrors.vehicle_brand =
                    "Vehicle brand is required";
            }

            if (
                !bookingFormData?.vehicle_model?.trim()
            ) {
                newErrors.vehicle_model =
                    "Vehicle model is required";
            }

            if (
                !bookingFormData?.vehicle_number?.trim()
            ) {
                newErrors.vehicle_number =
                    "Vehicle number is required";
            } else if (
                !vehicleNumberRegex.test(
                    bookingFormData.vehicle_number
                )
            ) {
                newErrors.vehicle_number =
                    "Enter valid vehicle number";
            }

            if (
                !bookingFormData?.service_type_id
            ) {
                newErrors.service_type_id =
                    "Service type is required";
            }
        }

        // STEP 3
        // inspection_list + inspection_notes skipped intentionally

        setErrors(newErrors);

        return (
            Object.keys(newErrors).length === 0
        );
    };

    // =========================
    // SUBMIT
    // =========================

    const handleSubmitBooking = async () => {
        const valid = validateStep();

        if (!valid) {
            toast.error(
                "Please fix validation errors"
            );
            return;
        }

        try {
            const resultAction: any =
                await dispatch(
                    createBooking(
                        bookingFormData
                    )
                );

            if (
                createBooking.fulfilled.match(
                    resultAction
                )
            ) {
                dispatch(getBooking());

                toast.success(
                    "Booking created successfully"
                );

                setTimeout(() => {
                    onClose?.();
                }, 200);
            } else {
                toast.error(
                    resultAction?.payload
                        ?.message ||
                    "Failed to create booking"
                );
            }
        } catch (error: any) {
            toast.error(
                "Something went wrong"
            );
            console.log(error);
        }
    };

    const handleNextStep = () => {
        const valid = validateStep();

        if (!valid) {
            toast.error(
                "Please fix validation errors"
            );
            return;
        }

        setBookingStep(
            (prev: any) => prev + 1
        );
    };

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
                {/* HEADER */}
                <div className="flex gap-5 sm:flex-row sm:items-center p-9 px-9 sticky z-50 border-t border-white/10 bg-[#0b0b0f]/95 backdrop-blur-xl">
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

                {/* CONTENT */}
                <div
                    className="
                    h-full overflow-y-auto
                    p-4 pb-40
                    sm:p-6
                    lg:p-10
                    "
                    style={{
                        WebkitOverflowScrolling:
                            "touch",
                    }}
                >
                    {/* STEPPER */}
                    <div className="mb-8 rounded-3xl border border-white/10 bg-[#0b0b0f]/80 p-4 backdrop-blur-xl sm:p-5">
                        <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-center">
                            {[
                                {
                                    step: 1,
                                    title:
                                        "Customer",
                                    icon: (
                                        <User2 />
                                    ),
                                },
                                {
                                    step: 2,
                                    title:
                                        "Vehicle",
                                    icon: (
                                        <CarFront />
                                    ),
                                },
                                {
                                    step: 3,
                                    title:
                                        "Inspection",
                                    icon: (
                                        <SearchIcon />
                                    ),
                                },
                                {
                                    step: 4,
                                    title:
                                        "Confirm",
                                    icon: (
                                        <CheckCheckIcon />
                                    ),
                                },
                            ].map(
                                (
                                    item,
                                    index
                                ) => {
                                    const active =
                                        bookingStep ===
                                        item.step;

                                    const completed =
                                        bookingStep >
                                        item.step;

                                    return (
                                        <React.Fragment
                                            key={
                                                item.step
                                            }
                                        >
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
                                                        {
                                                            item.title
                                                        }
                                                    </p>
                                                </div>
                                            </div>

                                            {index !==
                                                3 && (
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
                                }
                            )}
                        </div>
                    </div>

                    {/* STEP 1 */}
                    {bookingStep === 1 && (
                        <div className="grid gap-5 lg:grid-cols-2">

                            {/* CUSTOMER NAME */}
                            <div>
                                <label className="mb-2 block text-sm text-zinc-400">
                                    Customer Name
                                </label>

                                <input
                                    value={
                                        bookingFormData?.customer_name ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) => {
                                        dispatch(
                                            updateBookingForm(
                                                {
                                                    customer_name:
                                                        e
                                                            .target
                                                            .value,
                                                }
                                            )
                                        );

                                        setErrors(
                                            (
                                                prev: any
                                            ) => ({
                                                ...prev,
                                                customer_name:
                                                    "",
                                            })
                                        );
                                    }}
                                    placeholder="Enter customer name"
                                    className={cn(
                                        "w-full rounded-2xl border bg-black/40 px-5 py-4 outline-none",
                                        errors.customer_name
                                            ? "border-red-500"
                                            : "border-white/10 focus:border-violet-500"
                                    )}
                                />

                                {errors.customer_name && (
                                    <p className="mt-2 text-sm text-red-400">
                                        {
                                            errors.customer_name
                                        }
                                    </p>
                                )}
                            </div>

                            {/* PHONE */}
                            <div>
                                <label className="mb-2 block text-sm text-zinc-400">
                                    Phone Number
                                </label>

                                <input
                                    value={
                                        bookingFormData.phone_number
                                    }
                                    onChange={(
                                        e
                                    ) => {
                                        dispatch(
                                            updateBookingForm(
                                                {
                                                    phone_number:
                                                        e
                                                            .target
                                                            .value,
                                                }
                                            )
                                        );

                                        setErrors(
                                            (
                                                prev: any
                                            ) => ({
                                                ...prev,
                                                phone_number:
                                                    "",
                                            })
                                        );
                                    }}
                                    placeholder="+91 9876543210"
                                    className={cn(
                                        "w-full rounded-2xl border bg-black/40 px-5 py-4 outline-none",
                                        errors.phone_number
                                            ? "border-red-500"
                                            : "border-white/10 focus:border-violet-500"
                                    )}
                                />

                                {errors.phone_number && (
                                    <p className="mt-2 text-sm text-red-400">
                                        {
                                            errors.phone_number
                                        }
                                    </p>
                                )}
                            </div>

                            {/* EMAIL */}
                            <div>
                                <label className="mb-2 block text-sm text-zinc-400">
                                    Email Address
                                </label>

                                <input
                                    value={
                                        bookingFormData?.email_address ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) => {
                                        dispatch(
                                            updateBookingForm(
                                                {
                                                    email_address:
                                                        e
                                                            .target
                                                            .value,
                                                }
                                            )
                                        );

                                        setErrors(
                                            (
                                                prev: any
                                            ) => ({
                                                ...prev,
                                                email_address:
                                                    "",
                                            })
                                        );
                                    }}
                                    placeholder="customer@email.com"
                                    className={cn(
                                        "w-full rounded-2xl border bg-black/40 px-5 py-4 outline-none",
                                        errors.email_address
                                            ? "border-red-500"
                                            : "border-white/10 focus:border-violet-500"
                                    )}
                                />

                                {errors.email_address && (
                                    <p className="mt-2 text-sm text-red-400">
                                        {
                                            errors.email_address
                                        }
                                    </p>
                                )}
                            </div>

                            {/* LEAD SOURCE */}
                            <div>
                                <label className="mb-2 block text-sm text-zinc-400">
                                    Lead Source
                                </label>

                                <select
                                    value={
                                        bookingFormData?.lead_source ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) => {
                                        dispatch(
                                            updateBookingForm(
                                                {
                                                    lead_source:
                                                        e
                                                            .target
                                                            .value,
                                                }
                                            )
                                        );

                                        setErrors(
                                            (
                                                prev: any
                                            ) => ({
                                                ...prev,
                                                lead_source:
                                                    "",
                                            })
                                        );
                                    }}
                                    className={cn(
                                        "w-full rounded-2xl border bg-black/40 px-5 py-4 outline-none",
                                        errors.lead_source
                                            ? "border-red-500"
                                            : "border-white/10 focus:border-violet-500"
                                    )}
                                >
                                    <option value="">
                                        Select
                                    </option>

                                    <option>
                                        Website
                                    </option>

                                    <option>
                                        Instagram
                                    </option>

                                    <option>
                                        Walk-In
                                    </option>

                                    <option>
                                        Referral
                                    </option>
                                </select>

                                {errors.lead_source && (
                                    <p className="mt-2 text-sm text-red-400">
                                        {
                                            errors.lead_source
                                        }
                                    </p>
                                )}
                            </div>
                        </div>
                    )}

                    {/* STEP 2 */}
                    {bookingStep === 2 && (
                        <div className="grid gap-5 lg:grid-cols-2">

                            {/* BRAND */}
                            <div>
                                <label className="mb-2 block text-sm text-zinc-400">
                                    Vehicle Brand
                                </label>

                                <input
                                    value={
                                        bookingFormData?.vehicle_brand ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) => {
                                        dispatch(
                                            updateBookingForm(
                                                {
                                                    vehicle_brand:
                                                        e
                                                            .target
                                                            .value,
                                                }
                                            )
                                        );

                                        setErrors(
                                            (
                                                prev: any
                                            ) => ({
                                                ...prev,
                                                vehicle_brand:
                                                    "",
                                            })
                                        );
                                    }}
                                    placeholder="BMW"
                                    className={cn(
                                        "w-full rounded-2xl border bg-black/40 px-5 py-4 outline-none",
                                        errors.vehicle_brand
                                            ? "border-red-500"
                                            : "border-white/10 focus:border-violet-500"
                                    )}
                                />

                                {errors.vehicle_brand && (
                                    <p className="mt-2 text-sm text-red-400">
                                        {
                                            errors.vehicle_brand
                                        }
                                    </p>
                                )}
                            </div>

                            {/* MODEL */}
                            <div>
                                <label className="mb-2 block text-sm text-zinc-400">
                                    Vehicle Model
                                </label>

                                <input
                                    value={
                                        bookingFormData?.vehicle_model ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) => {
                                        dispatch(
                                            updateBookingForm(
                                                {
                                                    vehicle_model:
                                                        e
                                                            .target
                                                            .value,
                                                }
                                            )
                                        );

                                        setErrors(
                                            (
                                                prev: any
                                            ) => ({
                                                ...prev,
                                                vehicle_model:
                                                    "",
                                            })
                                        );
                                    }}
                                    placeholder="M4 Competition"
                                    className={cn(
                                        "w-full rounded-2xl border bg-black/40 px-5 py-4 outline-none",
                                        errors.vehicle_model
                                            ? "border-red-500"
                                            : "border-white/10 focus:border-violet-500"
                                    )}
                                />

                                {errors.vehicle_model && (
                                    <p className="mt-2 text-sm text-red-400">
                                        {
                                            errors.vehicle_model
                                        }
                                    </p>
                                )}
                            </div>

                            {/* VEHICLE NUMBER */}
                            <div>
                                <label className="mb-2 block text-sm text-zinc-400">
                                    Vehicle Number
                                </label>

                                <input
                                    value={
                                        bookingFormData?.vehicle_number ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) => {
                                        dispatch(
                                            updateBookingForm(
                                                {
                                                    vehicle_number:
                                                        e
                                                            .target
                                                            .value,
                                                }
                                            )
                                        );

                                        setErrors(
                                            (
                                                prev: any
                                            ) => ({
                                                ...prev,
                                                vehicle_number:
                                                    "",
                                            })
                                        );
                                    }}
                                    placeholder="DL 01 AB 1234"
                                    className={cn(
                                        "w-full rounded-2xl border bg-black/40 px-5 py-4 outline-none",
                                        errors.vehicle_number
                                            ? "border-red-500"
                                            : "border-white/10 focus:border-violet-500"
                                    )}
                                />

                                {errors.vehicle_number && (
                                    <p className="mt-2 text-sm text-red-400">
                                        {
                                            errors.vehicle_number
                                        }
                                    </p>
                                )}
                            </div>

                            {/* SERVICE TYPE */}
                            <div>
                                <label className="mb-2 block text-sm text-zinc-400">
                                    Service Type
                                </label>

                                <select
                                    value={
                                        bookingFormData?.service_type_id ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) => {
                                        dispatch(
                                            updateBookingForm(
                                                {
                                                    service_type_id:
                                                        e
                                                            .target
                                                            .value,
                                                }
                                            )
                                        );

                                        setErrors(
                                            (
                                                prev: any
                                            ) => ({
                                                ...prev,
                                                service_type_id:
                                                    "",
                                            })
                                        );
                                    }}
                                    className={cn(
                                        "w-full rounded-2xl border bg-black/40 px-5 py-4 outline-none",
                                        errors.service_type_id
                                            ? "border-red-500"
                                            : "border-white/10 focus:border-violet-500"
                                    )}
                                >
                                    <option value="">
                                        Select
                                    </option>

                                    {serviceList?.map(
                                        (
                                            item: any
                                        ) => {
                                            return (
                                                <option
                                                    key={
                                                        item?.id
                                                    }
                                                    value={
                                                        item?.id
                                                    }
                                                >
                                                    {item?.name ||
                                                        "N/a"}
                                                </option>
                                            );
                                        }
                                    )}
                                </select>

                                {errors.service_type_id && (
                                    <p className="mt-2 text-sm text-red-400">
                                        {
                                            errors.service_type_id
                                        }
                                    </p>
                                )}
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

                            <div className="flex flex-col items-center">
                                <div className="text-center">
                                    <div className="mt-3 text-5xl sm:text-7xl">
                                        <SparklesIcon />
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
                                    {inspectionList?.map(
                                        (
                                            item: any
                                        ) => (
                                            <label
                                                style={{
                                                    userSelect:
                                                        "none",
                                                }}
                                                onClick={() => {
                                                    const exists =
                                                        selectedIds?.includes(
                                                            item?.id
                                                        );

                                                    let updated =
                                                        [];

                                                    if (
                                                        exists
                                                    ) {
                                                        updated =
                                                            selectedIds.filter(
                                                                (
                                                                    id: number
                                                                ) =>
                                                                    id !==
                                                                    item?.id
                                                            );
                                                    } else {
                                                        updated =
                                                            [
                                                                ...selectedIds,
                                                                item?.id,
                                                            ];
                                                    }

                                                    dispatch(
                                                        updateBookingForm(
                                                            {
                                                                inspection_list:
                                                                    updated,
                                                            }
                                                        )
                                                    );
                                                }}
                                                key={
                                                    item?.id
                                                }
                                                className={cn(
                                                    "group flex cursor-pointer items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-all",
                                                    selectedIds?.includes(
                                                        item?.id
                                                    )
                                                        ? "border-violet-500/40 bg-violet-600/10"
                                                        : ""
                                                )}
                                            >
                                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black/40 text-2xl">
                                                    {
                                                        item?.icon
                                                    }
                                                </div>

                                                <div className="flex-1">
                                                    <p className="font-medium">
                                                        {
                                                            item.name
                                                        }
                                                    </p>

                                                    <p className="text-xs text-zinc-500">
                                                        Mark if damaged
                                                    </p>
                                                </div>

                                                {selectedIds?.includes(
                                                    item?.id
                                                ) ? (
                                                    <LucideCheckSquare
                                                        color={
                                                            "#a684ff"
                                                        }
                                                    />
                                                ) : (
                                                    <Square />
                                                )}
                                            </label>
                                        )
                                    )}
                                </div>
                            </div>

                            <div className="mt-8">
                                <label className="mb-3 block text-sm text-zinc-400">
                                    Inspection Notes
                                </label>

                                <textarea
                                    rows={5}
                                    placeholder="Write detailed vehicle inspection notes..."
                                    className="w-full rounded-3xl border border-white/10 bg-black/40 px-5 py-4 outline-none focus:border-violet-500"
                                    value={
                                        bookingFormData?.inspection_notes ||
                                        ""
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        dispatch(
                                            updateBookingForm(
                                                {
                                                    inspection_notes:
                                                        e
                                                            .target
                                                            .value,
                                                }
                                            )
                                        )
                                    }
                                />
                            </div>
                        </div>
                    )}

                    {/* STEP 4 */}
                    {bookingStep === 4 && (
                        <>
                            <div className="rounded-3xl border border-white/10 bg-black/30 p-4 sm:p-8">
                                <h2 className="text-2xl sm:text-3xl">
                                    Review & Confirm
                                </h2>

                                <p className="mt-3 text-zinc-400">
                                    Review booking details before saving.
                                </p>
                            </div>
                            <div className="mt-8 grid gap-5 lg:grid-cols-3"> {["Customer Details Completed", "Vehicle Information Added", "Inspection Checklist Completed",].map((item) => (<div key={item} className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-5" > <div className="flex items-center gap-3"> <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20"> <CheckCheckIcon /> </div> <div> <p className="font-medium"> {item} </p> </div> </div> </div>))} </div>
                        </>
                    )}
                    <div
                        style={{
                            height: 250,
                            paddingBottom: 100,
                        }}
                    />
                </div>

                {/* FOOTER */}
                <div className="sticky bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-[#0b0b0f]/95 backdrop-blur-xl">
                    <div className="flex items-center justify-between gap-3 p-3 sm:p-4 md:p-6">
                        <button
                            disabled={
                                bookingStep === 1
                            }
                            onClick={() =>
                                setBookingStep(
                                    (
                                        prev: any
                                    ) => prev - 1
                                )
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

                        {bookingStep === 4 ? (
                            <div className="flex flex-row">
                                <button
                                    disabled={loading}
                                    onClick={() => generateBookingPDF(bookingFormData, serviceList, inspectionList)}
                                    className="
                                    mr-4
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
                                    Generate PDF
                                </button>

                                <button
                                    disabled={loading}
                                    onClick={handleSubmitBooking}
                                    className=" rounded-xl sm:rounded-2xl bg-violet-600 font-semibold shadow-lg shadow-violet-600/30 hover:bg-violet-500 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3 px-3  px-4 py-2 text-sm
                            sm:px-6 sm:py-3 sm:text-base
                            lg:px-8 lg:py-4 lg:text-base whitespace-nowrap " >
                                    {loading ? (<> <svg className="h-5 w-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" > <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /> <path className="opacity-100" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /> </svg> Saving... </>) : ("Save Booking")} </button>
                            </div>
                        ) : (
                            <button
                                onClick={
                                    handleNextStep
                                }
                                className="
                                rounded-xl sm:rounded-2xl
                                bg-violet-600
                                font-semibold
                                shadow-lg shadow-violet-600/30

                                px-4 py-2 text-sm
                                sm:px-6 sm:py-3 sm:text-base
                                lg:px-8 lg:py-4
                                "
                            >
                                Next Step
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingForm;
