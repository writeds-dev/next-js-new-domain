'use client';

import { Box, Button, TextField, MenuItem, Typography } from '@mui/material';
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

const ScheduleYourCall = [
    "Morning (9 AM - 12 PM)",
    "Afternoon (12 PM - 3 PM)",
    "Evening (3 PM - 6 PM)",
    "Late Evening (6 PM - 8 PM)"
];

export default function Form({ hideTitle = false }: { hideTitle?: boolean }) {
    const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null);
    const [openEventDate, setOpenEventDate] = useState(false);
    const [isSubmitForm, setSubmitForm] = useState(false);
    const [showSnackbar, setShowSnackbar] = useState(false);
    const [currentUrl, setCurrentUrl] = useState<string | null>(null);

    const router = useRouter();

    useEffect(() => {
        if (!sessionStorage.getItem("initial_url")) {
            sessionStorage.setItem("initial_url", window.location.href);
        }
        setCurrentUrl(sessionStorage.getItem("initial_url") || "https://www.tablacuisine.com");
    }, []);

    // ✨ Premium styling for inputs
    const textFieldStyle = {
        '& .MuiInputBase-root': {
            backgroundColor: '#fff',
            fontSize: '0.85rem',
            height: '48px', // Slightly increased for better touch target
            borderRadius: '8px', // Soft rounded corners
        },
        '& .MuiOutlinedInput-notchedOutline': {
            borderColor: '#e5e7eb', // Subtle border
        },
        '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#7f1d1d', // Hover color
        },
        '& .MuiSelect-select': {
            padding: '12px 14px !important',
            display: 'flex',
            alignItems: 'center'
        },
        '& .MuiFormHelperText-root': {
            margin: '0',
            padding: '2px 0 0 4px',
            fontSize: '0.7rem',
            lineHeight: '1',
            minHeight: '14px',
        },
        '& .MuiInputBase-input': {
            padding: '12px 14px',
        },
        '& .MuiInputLabel-root': {
            fontSize: '0.85rem',
            transform: 'translate(14px, 13px) scale(1)',
        },
        '& .MuiInputLabel-shrink': {
            transform: 'translate(14px, -9px) scale(0.75)',
            backgroundColor: '#fff',
            padding: '0 4px',
        }
    };

    const formik = useFormik({
        initialValues: {
            name: "", location: "", email: "", phone: "",
            eventType: "", guests: "", eventDate: "",
            callbackTime: "", message: "",
        },
        validationSchema: Yup.object({
            name: Yup.string().required("Required"),
            location: Yup.string().required("Required"),
            email: Yup.string().email("Invalid").required("Required"),
            phone: Yup.string().required("Required").test("is-valid-phone", "Invalid", (val) => {
                try {
                    const parsed = phoneUtil.parseAndKeepRawInput(val || "", "US");
                    return phoneUtil.isValidNumber(parsed);
                } catch { return false; }
            }),
            eventType: Yup.string().required("Required"),
            guests: Yup.number().positive().integer().required("Required"),
            eventDate: Yup.date().required("Required"),
            callbackTime: Yup.string().required("Required"),
            message: Yup.string().required("Required"),
        }),
        onSubmit: async (values, form) => {
            setSubmitForm(true);
            setShowSnackbar(false);
            try {
                let parsedNumberDetails = { dialCode: 1, iso2: DEFAULT_REGION, country: DEFAULT_REGION };
                try {
                    const parsed = phoneUtil.parseAndKeepRawInput(values.phone, DEFAULT_REGION);
                    if (phoneUtil.isValidNumber(parsed)) {
                        parsedNumberDetails = {
                            dialCode: parsed.getCountryCode() || 1,
                            iso2: phoneUtil.getRegionCodeForNumber(parsed) || DEFAULT_REGION,
                            country: phoneUtil.getRegionCodeForNumber(parsed) || DEFAULT_REGION,
                        };
                    }
                } catch (e) { console.error(e); }

                const apiData = {
                    name: { firstName: values.name },
                    contact: {
                        email: values.email,
                        phone: { ...parsedNumberDetails, number: values.phone },
                    },
                    message: values.message,
                    subFields: {
                        address: values.location,
                        eventDate: values.eventDate,
                        eventType: values.eventType,
                        guests: values.guests,
                        callbackTime: values.callbackTime,
                        url: currentUrl
                    }
                };

                const emailHtml = `
                    <h3>New Catering Inquiry</h3>
                    <p><b>Name:</b> ${values.name}</p>
                    <p><b>Email:</b> ${values.email}</p>
                    <p><b>Phone:</b> ${values.phone}</p>
                    <p><b>Event:</b> ${values.eventType} on ${values.eventDate}</p>
                    <p><b>Location:</b> ${values.location}</p>
                    <p><b>Preferred Slot for Call:</b> ${values.callbackTime}</p>
                    <p><b>Guests:</b> ${values.guests}</p>
                    <hr/>
                    <p><b>Message:</b> ${values.message}</p>
                `;

                const sendEmail = (emailTo: string) => {
                    return axios.post("https://api.gourmetchefsglobal.com/api/email/send", {
                        emailTo,
                        emailFrom: "info@tablacuisine.com",
                        object: { html: emailHtml, subject: "Catering Form - Callback Requested" }
                    });
                };

                await Promise.all([
                    axios.post("https://api.tablacuisine.com/api/website/query", { ...apiData, type: 'CATERING_CONTACT_US' }),
                    sendEmail("events@tablacuisine.com"),
                    sendEmail("info@tablacuisine.com"),
                    sendEmail("okaysendme01.com")
                ]);

                form.resetForm();
                router.push("/thankyou");
            } catch (error) {
                console.error("Submission error:", error);
                setShowSnackbar(true);
            } finally {
                setSubmitForm(false);
            }
        },
    });

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Box
                component="form"
                onSubmit={formik.handleSubmit}
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 1.5,
                    width: '100%',
                    maxWidth: 550, 
                    mx: "auto",
                    p: { xs: 2, md: 4 },
                    boxSizing: 'border-box',
                    backgroundColor: '#fff',
                 
                }}
            >
                {!hideTitle && (
                    <Box sx={{ textAlign: 'center', mb: 2 }}>
                        <Typography variant="h5" sx={{ fontWeight: 800, color: '#7f1d1d', textTransform: 'uppercase', letterSpacing: '1px', mb: 0.5 }}>
                            Request A Quote
                        </Typography>
                        <Box sx={{ width: 60, height: 4, bgcolor: '#7f1d1d', mx: 'auto', borderRadius: 2 }} />
                    </Box>
                )}

                {/* Grid Container */}
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: { xs: 1.5, sm: 2 } }}>

                    {/* Row 1 */}
                    <TextField sx={textFieldStyle} label="Name" fullWidth {...formik.getFieldProps("name")} error={formik.touched.name && !!formik.errors.name} helperText={(formik.touched.name && formik.errors.name) || " "} />
                    <TextField sx={textFieldStyle} label="Event Location" fullWidth {...formik.getFieldProps("location")} error={formik.touched.location && !!formik.errors.location} helperText={(formik.touched.location && formik.errors.location) || " "} />

                    {/* Row 2 */}
                    <TextField sx={textFieldStyle} label="Email" fullWidth {...formik.getFieldProps("email")} error={formik.touched.email && !!formik.errors.email} helperText={(formik.touched.email && formik.errors.email) || " "} />
                    <TextField sx={textFieldStyle} label="Phone Number" fullWidth {...formik.getFieldProps("phone")} error={formik.touched.phone && !!formik.errors.phone} helperText={(formik.touched.phone && formik.errors.phone) || " "} />

                    {/* Row 3 */}
                    <TextField sx={textFieldStyle} label="Event Type" fullWidth {...formik.getFieldProps("eventType")} error={formik.touched.eventType && !!formik.errors.eventType} helperText={(formik.touched.eventType && formik.errors.eventType) || " "} />
                    <TextField sx={textFieldStyle} label="No. of Guests" type="number" fullWidth {...formik.getFieldProps("guests")} error={formik.touched.guests && !!formik.errors.guests} helperText={(formik.touched.guests && formik.errors.guests) || " "} />

                    {/* Row 4 - Date and Schedule Call */}
                    <DatePicker
                        label="Event Date"
                        open={openEventDate}
                        onOpen={() => setOpenEventDate(true)}
                        onClose={() => setOpenEventDate(false)}
                        value={selectedDate}
                        onChange={(val) => {
                            setSelectedDate(val);
                            formik.setFieldValue("eventDate", val ? dayjs(val).format("YYYY-MM-DD") : "");
                        }}
                        slotProps={{
                            textField: {
                                fullWidth: true,
                                sx: textFieldStyle,
                                onClick: () => setOpenEventDate(true),
                                error: formik.touched.eventDate && !!formik.errors.eventDate,
                                helperText: (formik.touched.eventDate && (formik.errors.eventDate as string)) || " "
                            },
                        }}
                    />

                    <TextField
                        select
                        label="Schedule Your Call"
                        fullWidth
                        sx={textFieldStyle}
                        {...formik.getFieldProps("callbackTime")}
                        error={formik.touched.callbackTime && !!formik.errors.callbackTime}
                        helperText={(formik.touched.callbackTime && formik.errors.callbackTime) || " "}
                    >
                        {ScheduleYourCall.map((option) => (
                            <MenuItem key={option} value={option} sx={{ fontSize: '0.85rem' }}>{option}</MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        label="Additional Message"
                        fullWidth
                        multiline
                        rows={3}
                        sx={{
                            ...textFieldStyle,
                            gridColumn: { xs: 'span 1', sm: 'span 2' },
                            '& .MuiInputBase-root': { height: 'auto', minHeight: '100px', fontSize: '0.85rem', alignItems: 'flex-start' }
                        }}
                        {...formik.getFieldProps("message")}
                        error={formik.touched.message && !!formik.errors.message}
                        helperText={(formik.touched.message && formik.errors.message) || " "}
                    />
                </Box>

                <Button
                    disabled={isSubmitForm}
                    type="submit"
                    variant="contained"
                    fullWidth
                    sx={{
                        mt: 1,
                        py: 1.8,
                        fontSize: '1rem',
                        fontWeight: '100',
                        borderRadius: '30px',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        backgroundColor: '#4d5c0a',
                        '&:hover': { backgroundColor: '#991b1b' },
                        boxShadow: '0 10px 20px rgba(127, 29, 29, 0.2)'
                    }}
                >
                    {isSubmitForm ? 'Submitting...' : 'Submit Request'}
                </Button>
            </Box>
            {showSnackbar && <SnackbarAlert message="Submission Failed." />}
        </LocalizationProvider>
    );
}