'use client';

import { Box } from '@mui/material';
import { Button } from "@mui/material"
import { TextField } from "@mui/material"
import dayjs, { Dayjs } from "dayjs";
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from "yup";
import axios from 'axios';
import { PhoneNumberUtil } from "google-libphonenumber";
import { useRouter } from 'next/navigation';
import SnackbarAlert from "../shared/alert";

const phoneUtil = PhoneNumberUtil.getInstance();
const DEFAULT_REGION = "US"; 

type FormProps = {
    hideTitle?: boolean; 
};
export default function Form({ hideTitle = false }: FormProps) {

    const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null);
    const [open, setOpen] = useState(false);
    const [isSubmitForm, setSubmitForm] = useState(false);
    const [showSnackbar, setShowSnackbar] = useState(false); 
    const [currentUrl, setCurrentUrl] = useState<string | null>(null);

    const router = useRouter();

    useEffect(() => {
        if (!sessionStorage.getItem("initial_url")) {
            sessionStorage.setItem("initial_url", window.location.href);
        }
        const url = sessionStorage.getItem("initial_url");
        setCurrentUrl(url || "https://www.tablacuisine.com");
    }, []);
    
    const formik = useFormik({
        initialValues: {
            name: "",
            location: "",
            email: "",
            phone: "",
            eventType: "",
            guests: "",
            eventDate: "",
            message: "", 
        },
        validationSchema: Yup.object({
            name: Yup.string().required("Name is required"),
            location: Yup.string().required("Location is required"),
            email: Yup.string().email("Invalid email").required("Email is required"),
            phone: Yup.string()
                .required("Phone number is required")
                .test("is-valid-phone", "Invalid phone number", (value) => {
                    if (!value) return false;
                    try {
                        const parsedNumber = phoneUtil.parseAndKeepRawInput(value, DEFAULT_REGION);
                        return phoneUtil.isValidNumber(parsedNumber);
                    } catch (error) {
                        console.error("error in the phone parse", error);
                        return false;
                    }
                }),
            eventType: Yup.string().required("Event type is required"),
            guests: Yup.number()
                .positive("Must be a positive number")
                .integer("Must be a whole number")
                .required("Number of guests is required"),
            eventDate: Yup.date().required("Event date is required"),
            message: Yup.string().required("Message is Required"), 
        }),
        validateOnBlur: true,
        validateOnChange: true, 
        onSubmit: async (values, form) => {
            if (Object.keys(formik.errors).length > 0) {
                console.error("Client-side validation failed:", formik.errors);
                return;
            }

            setSubmitForm(true);
            setShowSnackbar(false); 
            try {
                let parsedNumberDetails: { dialCode: number, iso2: string, country: string } | null = null;
                try {
                    const parsed = phoneUtil.parseAndKeepRawInput(values.phone, DEFAULT_REGION);
                    if (phoneUtil.isValidNumber(parsed)) {
                        parsedNumberDetails = {
                            dialCode: parsed.getCountryCode() || 1,
                            iso2: phoneUtil.getRegionCodeForNumber(parsed) || DEFAULT_REGION,
                            country: phoneUtil.getRegionCodeForNumber(parsed) || DEFAULT_REGION,
                        };
                    }
                } catch (e) {
                    console.error("Phone parsing failed before API call:", e);
                }
                const apiData = {
                    name: { firstName: values.name },
                    contact: {
                        email: values.email,
                        phone: {
                            dialCode: parsedNumberDetails?.dialCode || 1,
                            iso2: parsedNumberDetails?.iso2 || DEFAULT_REGION,
                            country: parsedNumberDetails?.country || DEFAULT_REGION,
                            number: values.phone
                        },
                    },
                    message: values.message,
                    subFields: {
                        address: values.location,
                        eventDate: values.eventDate,
                        eventType: values.eventType,
                        guests: values.guests,
                        url: currentUrl
                    }
                }
                const queryPromise = axios.post(
                    "https://api.tablacuisine.com/api/website/query", { ...apiData, type: 'CATERING_CONTACT_US' }
                );
                const newEmailApiUrl = "https://api.gourmetchefsglobal.com/api/email/send";
                const emailFrom = "info@tablacuisine.com";
                const emailSubject = "Tabla Cuisine - Catering Form Submission";
                const emailHtml = `
                </br></br>
                <p>Name: ${values?.name}</p></br>
                <p>Email ID: ${values?.email}</p></br>
                <p>Phone Number: ${values?.phone}</p></br>
                <p>Event Date: ${values?.eventDate}</p></br>
                <p>Event Location: ${values?.location}</p></br>
                <p>Type Of Event: ${values?.eventType}</p></br>
                <p>Number Of Guests: ${values?.guests}</p></br>
                <p>Message/Additional Details: ${values?.message || 'N/A'}</p></br>
                <p>URL: ${currentUrl}</p></br>
                `;
                const sendEmail = (emailTo: string) => {
                    const payload = {
                        emailTo: emailTo,
                        emailFrom: emailFrom,
                        object: {
                            html: emailHtml,
                            subject: emailSubject
                        }
                    };
                    return axios.post(newEmailApiUrl, payload, {
                        headers: { 'Content-Type': 'application/json' }
                    });
                };

                const emailPromises = [
                    sendEmail("events@tablacuisine.com"),
                    sendEmail("info@tablacuisine.com"),
                ];
                const allPromises = [queryPromise, ...emailPromises];
                const [
                    queryResponse,
                    eventsEmailResponse,
                    infoEmailResponse,
                ] = await Promise.all(allPromises);
                const isQuerySuccess = queryResponse.status >= 200 && queryResponse.status < 300;
                const isEventsEmailSuccess = eventsEmailResponse.status >= 200 && eventsEmailResponse.status < 300;
                const isInfoEmailSuccess = infoEmailResponse.status >= 200 && infoEmailResponse.status < 300
                
                if (isQuerySuccess && isEventsEmailSuccess && isInfoEmailSuccess) {
                     form.resetForm();
                    router.push("/thankyou"); 
                } else {
                    console.error(
                        " API/Email calls failed.",
                        "\nQuery Status:", queryResponse.status,
                        "\nEvents Email Status:", eventsEmailResponse.status,
                        "\nInfo Email Status:", infoEmailResponse.status,
                    );
                    setShowSnackbar(true); 
                }
            } catch (error) {

                console.error("Form submission error:", error);
                setShowSnackbar(true); 
            } finally {
                setSubmitForm(false);
            }
        },
    });
    return (<LocalizationProvider dateAdapter={AdapterDayjs}>
        <Box
            component="form"
            onSubmit={formik.handleSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: 2, maxWidth: 450, mx: "auto", p: 0 }}
        >
            {!hideTitle && (
                <>
                    <h2 className="text-2xl font-bold text-red-900 text-center uppercase tracking-[.08em] mb-2">
                        Request A Quote
                    </h2>
                    <div className="w-16 h-1 bg-red-900 mx-auto mt-0 mb-2"></div>
                </>
            )}
            <div className="grid grid-cols-2 gap-6">
                <TextField
                    label="Name"
                    variant="outlined"
                    fullWidth
                    size="medium"
                    {...formik.getFieldProps("name")}
                    error={formik.touched.name && Boolean(formik.errors.name)}
                    helperText={formik.touched.name && formik.errors.name}
                />

                <TextField
                    label="Location of Event"
                    variant="outlined"
                    fullWidth
                    size="medium"
                    {...formik.getFieldProps("location")}
                    error={formik.touched.location && Boolean(formik.errors.location)}
                    helperText={formik.touched.location && formik.errors.location}
                />
                <TextField
                    label="Email"
                    variant="outlined"
                    fullWidth
                    size="medium"
                    {...formik.getFieldProps("email")}
                    error={formik.touched.email && Boolean(formik.errors.email)}
                    helperText={formik.touched.email && formik.errors.email}
                />
                <TextField
                    label="Phone Number"
                    variant="outlined"
                    fullWidth
                    size="medium"
                    {...formik.getFieldProps("phone")}
                    error={formik.touched.phone && Boolean(formik.errors.phone)}
                    helperText={formik.touched.phone && formik.errors.phone}
                />
                <TextField
                    label="Type of Event"
                    variant="outlined"
                    fullWidth
                    size="medium"
                    {...formik.getFieldProps("eventType")}
                    error={formik.touched.eventType && Boolean(formik.errors.eventType)}
                    helperText={formik.touched.eventType && formik.errors.eventType}
                />
                <TextField
                    label="Number of Guests"
                    variant="outlined"
                    type="number"
                    fullWidth
                    size="medium"
                    {...formik.getFieldProps("guests")}
                    error={formik.touched.guests && Boolean(formik.errors.guests)}
                    helperText={formik.touched.guests && formik.errors.guests}
                />
            </div>
            <DatePicker
                label="Event Date"
                open={open}
                onOpen={() => setOpen(true)}
                onClose={() => setOpen(false)}
                value={selectedDate}
                onChange={(newDate: Dayjs | null) => {
                    setSelectedDate(newDate);
                    formik.setFieldValue("eventDate", dayjs(newDate).format("YYYY-MM-DD"));
                    setOpen(false);
                }}
                slotProps={{
                    textField: {
                        fullWidth: true,
                        size: 'medium',
                        onClick: () => setOpen(true),
                        error: formik.touched.eventDate && Boolean(formik.errors.eventDate),
                        helperText: formik.touched.eventDate && formik.errors.eventDate,
                    },
                }}
            />
            
            <TextField
                label="Message"
                variant="outlined"
                fullWidth
                multiline
                rows={4} 
                size="medium"
                {...formik.getFieldProps("message")}
                error={formik.touched.message && Boolean(formik.errors.message)}
                helperText={formik.touched.message && formik.errors.message}
            />
            
            <Button disabled={isSubmitForm} type="submit" className="button-green mt-2" variant="contained">
                {isSubmitForm ? 'Submitting...' : 'Submit'}
            </Button>
        </Box>
        {showSnackbar && <SnackbarAlert message="Submission Failed. Please try again." />}

    </LocalizationProvider>
    )
}