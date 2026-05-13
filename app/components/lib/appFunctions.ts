import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
// import "@/app/assets/logo.png"



const getBase64ImageFromURL = async (
    url: string
) => {
    const data = await fetch(url);

    const blob = await data.blob();

    return new Promise<string>(
        (resolve) => {
            const reader =
                new FileReader();

            reader.readAsDataURL(blob);

            reader.onloadend = () => {
                resolve(
                    reader.result as string
                );
            };
        }
    );
};


export const generateBookingPDF = async (bookingFormData: any, serviceList: any, inspectionList: any) => {
    const doc = new jsPDF();

    // =========================
    // COLORS
    // =========================
    const primary = "#8c52ff"; // violet
    const dark = "#111827";
    const gray = "#6b7280";

    // =========================
    // LOGO
    // =========================
    try {

        // =========================
        // GET BASE64 LOGO
        // =========================
        // const logoBase64 =
        //     await getBase64ImageFromURL(
        //         '/logo.png'
        //     );
        // doc.addImage(
        //     logoBase64,
        //     "PNG",
        //     14,
        //     10,
        //    45, 
        //    20
        // );
    } catch (err) {
        console.log("Logo not found");
    }

    // =========================
    // COMPANY DETAILS
    // =========================
    doc.setFontSize(22);
    doc.setTextColor(primary);
    const logoBase64 =
        await getBase64ImageFromURL(
            '/logo.png'
        );
    doc.addImage(
        logoBase64,
        "PNG",
        14,
        10,
        100,
        20
    );

    doc.setFontSize(10);
    doc.setTextColor(gray);

    doc.text(
        "Premium Vehicle Detailing Services",
        14,
        36
    );

    doc.text(
        "Sector 37, Pataudi Road, Gurugram, Hariyana | +91 9876543210",
        14,
        40
    );

    // Divider
    doc.setDrawColor(220);
    doc.line(14, 45, 196, 42);

    // =========================
    // TITLE
    // =========================
    doc.setFontSize(18);
    doc.setTextColor(dark);
    doc.text("Vehicle Booking Report", 14, 55);

    doc.setFontSize(11);
    doc.setTextColor(gray);

    doc.text(
        `Generated on: ${new Date().toLocaleString()}`,
        14,
        62
    );

    // =========================
    // CUSTOMER DETAILS
    // =========================
    autoTable(doc, {
        startY: 72,
        head: [["Customer Details", ""]],
        body: [
            [
                "Customer Name",
                bookingFormData?.customer_name || "N/A",
            ],
            [
                "Phone Number",
                bookingFormData?.phone_number || "N/A",
            ],
            [
                "Email Address",
                bookingFormData?.email_address || "N/A",
            ],
            [
                "Lead Source",
                bookingFormData?.lead_source || "N/A",
            ],
        ],
        theme: "grid",
        headStyles: {
            fillColor: primary,
        },
    });

    // =========================
    // VEHICLE DETAILS
    // =========================
    autoTable(doc, {
        startY: (doc as any).lastAutoTable.finalY + 10,
        head: [["Vehicle Details", ""]],
        body: [
            [
                "Vehicle Brand",
                bookingFormData?.vehicle_brand || "N/A",
            ],
            [
                "Vehicle Model",
                bookingFormData?.vehicle_model || "N/A",
            ],
            [
                "Vehicle Number",
                bookingFormData?.vehicle_number || "N/A",
            ],
            [
                "Service Type",
                serviceList?.find(
                    (item: any) =>
                        item.id ==
                        bookingFormData?.service_type_id
                )?.name || "N/A",
            ],
        ],
        theme: "grid",
        headStyles: {
            fillColor: primary,
        },
    });

    // =========================
    // INSPECTION DETAILS
    // =========================
    const selectedInspectionNames =
        inspectionList
            ?.filter((item: any) =>
                bookingFormData?.inspection_list?.includes(
                    item.id
                )
            )
            ?.map((item: any) => item.name)
            ?.join(", ") || "No damages marked";

    autoTable(doc, {
        startY: (doc as any).lastAutoTable.finalY + 10,
        head: [["Inspection Details", ""]],
        body: [
            [
                "Damages Marked",
                selectedInspectionNames,
            ],
            [
                "Inspection Notes",
                bookingFormData?.inspection_notes ||
                "N/A",
            ],
        ],
        theme: "grid",
        headStyles: {
            fillColor: primary,
        },
        styles: {
            cellWidth: "wrap",
        },
    });

    // =========================
    // FOOTER
    // =========================
    const pageHeight =
        doc.internal.pageSize.height;

    doc.setFontSize(10);
    doc.setTextColor(gray);

    doc.text(
        "Thank you for choosing our service.",
        14,
        pageHeight - 20
    );

    doc.text(
        "Powered by",
        14,
        pageHeight - 14
    );
    doc.setTextColor(primary);
    doc.text(
        "Detailing Lexicon",
        34,
        pageHeight - 14
    );
    // =========================
    // SAVE PDF
    // =========================
    doc.save(
        `Booking-${bookingFormData?.vehicle_number || "report"}.pdf`
    );
};