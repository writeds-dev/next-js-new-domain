"use client";
import { AiOutlineFileSearch } from "react-icons/ai";
import React, { useState } from "react";
import Image from "next/image";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Typography,
    Box,
    IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { MdOutlineMenuBook } from "react-icons/md";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { downloadSangeetMenu } from "@/shared/emailTemplate/sangeet";
import { PhoneNumberUtil } from 'google-libphonenumber';
const phoneUtil = PhoneNumberUtil.getInstance();

type FormValues = {
    fullName: string;
    email: string;
    phone: string;
}

const validationSchema = Yup.object({
    fullName: Yup.string().required("Full Name is required"),
    email: Yup.string().email("Invalid email format").required("Email is required"),
    phone: Yup.string()
        .required("Phone number is required")
        .test("is-valid-phone", "Invalid phone number", (value) => {
            if (!value) return false;
            try {
                const parsedNumber = phoneUtil.parseAndKeepRawInput(value, "US");
                return phoneUtil.isValidNumber(parsedNumber);
            } catch (error) {
                console.log(error, "This is error ...");
                return false;
            }
        }),
});


export default function Sangeet() {
    const PDF_URL = "https://www.tablacatering.com/shared/Sangeet.pdf";
    const [formModalOpen, setFormModalOpen] = useState(false);

    const handleOpenForm = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setFormModalOpen(true);
    };
    const handleCloseForm = () => {
        setFormModalOpen(false);
    };
    
    // NOTE: The handleSubmit logic is unchanged, as the fix is in the UI (Step 2)
    const handleSubmit = async (
        values: FormValues,
        { setSubmitting }: { setSubmitting: (s: boolean) => void }
    ) => {
        setSubmitting(true); 
        const fullname = values.fullName?.trim() || ""
        const email = values.email?.trim() || ""

        if (!email || !fullname) {
            console.warn("Missing email or name", { email, fullname })
            setSubmitting(false); 
            return;
        }

        const isBrowser = typeof window !== "undefined";
        const fullUrl = isBrowser 
            ? (localStorage.getItem("initial_url") || "URL_NOT_AVAILABLE") 
            : "URL_NOT_AVAILABLE";
        
        const websiteHost = isBrowser 
            ? (window.location.host || "unknown-host.com") 
            : "unknown-host.com";

        try {
            const emailTemplate = downloadSangeetMenu(fullname, PDF_URL);
            const formData = {
                fullname,
                email,
                phone: values.phone?.trim() || " ",
                pdfLink: PDF_URL,
                object: {
                    subject: "Your Tabla Sangeet & Event Venues in Orlando, FL",
                    html: emailTemplate,
                },
                fullUrl,
                websiteHost,
                type: "sangeet_menu_download"
            };

            const response = await axios.post("https://api.gourmetchefsglobal.com/api/forms", formData, {
                headers: { "Content-Type": "application/json" },
            });
            
            console.log(response.data);
            setFormModalOpen(false);
            window.location.href = "/thankyou";
            
        } catch (error) {
            console.error("Error sending email:", error);
        } finally {
            // This runs after API fails OR after redirection if redirection doesn't exit the process.
            setSubmitting(false);
        }
    };
    

    return (
        <section className="sangeet-area mt-10">
            <div className="relative flex max-w-6xl mx-auto px-6 overflow-hidden">
                <div className="relative w-full">
                    <Image
                        src="/shared/wedding/sangeet-area.webp"
                        width={1200}
                        height={700}
                        alt="Sangeet"
                        className="w-full h-[500px] sm:h-[500px] md:h-[550px] rounded-xl object-cover"
                    />
                    <div
                        className="
                        absolute 
                        top-1/2 right-3 md:right-5 left-auto 
                        -translate-y-1/2 
                        rounded-xl border border-white 
                        bg-white py-6 px-6 
                        shadow-lg shadow-black/5 
                        saturate-200 backdrop-blur-sm 
                        max-w-lg
                        sm:max-w-md
                        md:max-w-lg
                        w-[92%] sm:w-auto
                        "
                    >
                        <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-black mb-4">
                            Sangeet Night
                        </h2>
                        <p className="text-sm sm:text-base md:text-lg text-gray-800 mb-6">
                            A Sangeet is more than just an event — it’s an auspicious night
                            where your loved ones find joy, music, and endless dancing. We
                            tune in with your favourite cuisine and make this festive vibe
                            even more special. As they say, the way to the heart is through
                            the stomach. We ensure to present the best — from starters to main
                            courses — where every dish serves your guests with energy and
                            leaves them with a lasting smile.
                        </p>
                        <button
                            onClick={handleOpenForm}
                            className="cursor-pointer text-white bg-[#5e0407] font-medium rounded-lg text-md px-4 py-3 inline-flex items-center"
                        >
                            <AiOutlineFileSearch className="me-2" /> Explore Packages
                        </button>
                    </div>
                </div>
            </div>

            <Dialog
                open={formModalOpen}
                onClose={handleCloseForm}
                maxWidth="xs"
                fullWidth
            >
                <Box>
                    <Box
                        display="flex"
                        justifyContent="space-between"
                        alignItems="center"
                        className="bg-[#a50d12] text-white"
                        gap={3}
                        px={2}
                        pt={1.2}
                        pb={1}
                    >
                        <div>
                            <DialogTitle sx={{ p: 0 }} className="flex gap-1 items-center">
                                <MdOutlineMenuBook className="me-1" /> Download Menu
                            </DialogTitle>
                        </div>
                        <IconButton onClick={handleCloseForm}>
                            <CloseIcon className="text-white" />
                        </IconButton>
                    </Box>

                    

                    <Formik<FormValues>
                        initialValues={{ fullName: "", email: "", phone: "" }} 
                        validationSchema={validationSchema}
                        onSubmit={handleSubmit}
                    >
                        {({ values, errors, touched, handleChange, handleBlur, isSubmitting }) => (
                            <Form>
                                <DialogContent sx={{ pb: 1 }}>
                                    <div className="mb-4">
                                        <Typography variant="body2" mb={1}>
                                            Full Name
                                        </Typography>
                                        <TextField
                                            label="Enter your Name"
                                            type="text"
                                            fullWidth
                                            variant="outlined"
                                            name="fullName"
                                            value={values.fullName}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            error={touched.fullName && Boolean(errors.fullName)}
                                            helperText={touched.fullName && errors.fullName}
                                        />
                                    </div>

                                    <div className="mb-4">
                                        <Typography variant="body2" mb={1}>
                                            Email ID
                                        </Typography>
                                        <TextField
                                            label="Enter your Email ID"
                                            type="email"
                                            fullWidth
                                            variant="outlined"
                                            name="email"
                                            value={values.email}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            error={touched.email && Boolean(errors.email)}
                                            helperText={touched.email && errors.email}
                                        />
                                    </div>

                                    <div className="mb-4">
                                        <Typography variant="body2" mb={1}>
                                            Phone Number
                                        </Typography>
                                        <TextField
                                            label="Enter your Phone Number"
                                            type="tel"
                                            fullWidth
                                            variant="outlined"
                                            name="phone"
                                            value={values.phone}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            error={touched.phone && Boolean(errors.phone)}
                                            helperText={touched.phone && errors.phone}
                                        />
                                    </div>
                                </DialogContent>

                                <DialogActions sx={{ px: 3, pb: 2 }}>
                                    <Button
                                        color="success"
                                        variant="contained"
                                        className="w-full"
                                        type="submit"
                                    
                                        disabled={isSubmitting || !values.fullName || !values.email || !values.phone}
                                    >
                                        {isSubmitting ? 'Submitting...' : 'Submit'}
                                    </Button>
                                </DialogActions>
                            </Form>
                        )}
                    </Formik>
                </Box>
            </Dialog>
        </section>
    );
}