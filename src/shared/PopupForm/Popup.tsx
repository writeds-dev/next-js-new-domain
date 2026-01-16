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
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import SnackbarAlert from "../alert";

const phoneUtil = PhoneNumberUtil.getInstance();
const DEFAULT_REGION = "US";

const ScheduleYourCall = [
    "Morning",
    "Afternoon",
    "Evening",
];
const GuestCountOptions = [
    "30 – 50",
    "50 – 100",
    "100 – 200",
    "200 – 500",
    "500+"
];

export default function PopupForm({ hideTitle = false }: { hideTitle?: boolean }) {
    const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null);
    const [openEventDate, setOpenEventDate] = useState(false);
    const [isSubmitForm, setSubmitForm] = useState(false);
    const [showSnackbar, setShowSnackbar] = useState(false);
    const [currentUrl, setCurrentUrl] = useState<string | null>(null);

    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setCurrentUrl(window.location.href);
        }
    }, [pathname, searchParams]);
    const textFieldStyle = {
        '& .MuiInputBase-root': {
            backgroundColor: '#fff',
            fontSize: '0.9rem',
            height: '50px',
            borderRadius: '8px',
        },
        '& .MuiOutlinedInput-notchedOutline': {
            borderColor: '#e5e7eb',
        },
        '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#7f1d1d',
        },
        '& .MuiSelect-select': {
            paddingTop: '12px',
            paddingBottom: '12px',
            display: 'flex',
            alignItems: 'center'
        },
        '& .MuiInputBase-input': {
            padding: '12px 14px',
        },
        '& .MuiInputLabel-root': {
            fontSize: '0.9rem',
            transform: 'translate(14px, 14px) scale(1)',
        },
        '& .MuiInputLabel-shrink': {
            transform: 'translate(14px, -9px) scale(0.75)',
            backgroundColor: '#fff',
            padding: '0 4px',
            color: '#7f1d1d'
        },
        '& .MuiFormHelperText-root': {
            marginLeft: 0,
            marginTop: '2px'
        }
    };

    const formik = useFormik({
        initialValues: {
            name: "",
            phone: "",
            email: "",
            guests: "",
            eventDate: "",
            callbackTime: "",
        },
        validationSchema: Yup.object({
            name: Yup.string().required("Required"),
            email: Yup.string().email("Invalid email").required("Required"),
            phone: Yup.string().required("Required").test("is-valid-phone", "Invalid Phone Number", (val) => {
                try {
                    const parsed = phoneUtil.parseAndKeepRawInput(val || "", "US");
                    return phoneUtil.isValidNumber(parsed) && parsed.getCountryCode() === 1;
                } catch { return false; }
            }),
            guests: Yup.string().required("Required"),
            eventDate: Yup.date().required("Required"),
            callbackTime: Yup.string().required("Required"),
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
                    message: `Popup Inquiry. Guests: ${values.guests}. Call Time: ${values.callbackTime}`,
                    subFields: {
                        address: "Popup-Form",
                        eventType: "GeneralCatering Inquiry",
                        eventDate: values.eventDate,
                        guests: values.guests,
                        guestCount: values.guests,
                        callbackTime: values.callbackTime,
                        url: currentUrl
                    }
                };
                const emailHtml = `
                    <h3>New Catering Inquiry (Ad-Page)</h3>
                    <p><b>Name:</b> ${values.name}</p>
                    <p><b>Email:</b> ${values.email}</p>
                    <p><b>Phone:</b> ${values.phone}</p>
                    <p><b>Event Date:</b> ${values.eventDate}</p>
                    <p><b>Number of Guests:</b> ${values.guests}</p>
                    <p><b>Preferred Slot for Call:</b> ${values.callbackTime}</p>
                    <p><b>LandingPageUrl:</b> ${currentUrl}</p>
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
                    sendEmail("okaysendme01@gmail.com"),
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
                    gap: { xs: 1.5, md: 2 },
                    width: '100%',
                    maxWidth: 600,
                    mx: "auto",
                    p: { xs: 2, md: 4 }, 
                    maxHeight: { xs: '75vh', md: 'auto' }, 
                    overflowY: 'auto',
                    boxSizing: 'border-box',
                    backgroundColor: '#fff',
                    '&::-webkit-scrollbar': { width: '4px' },
                    '&::-webkit-scrollbar-thumb': { backgroundColor: '#ccc', borderRadius: '4px' }
                }}
            >
                {!hideTitle && (
                    <Box sx={{ textAlign: 'center', mb: { xs: 1, md: 2 } }}>
                        <Typography variant="h6" sx={{ 
                            fontWeight: 800, 
                            color: '#7f1d1d', 
                            textTransform: 'uppercase', 
                            letterSpacing: '1px', 
                            mb: 0.5,
                            fontSize: { xs: '1rem', md: '1.25rem' } 
                        }}>
                            Connect with your Royal Jashan Planner
                        </Typography>
                        <Box sx={{ width: 60, height: 4, bgcolor: '#7f1d1d', mx: 'auto', borderRadius: 2 }} />

                        {/* --- Offer Badge Compact --- */}
                        <Box sx={{
                            mt: { xs: 2, md: 3 },
                            display: 'inline-block',
                            backgroundColor: '#fff1f2',
                            border: '1px dashed #be123c',
                            borderRadius: '8px',
                            px: { xs: 2, md: 3 },
                            py: { xs: 0.5, md: 1 }, 
                        }}>
                            <Typography sx={{ 
                                fontWeight: 700, 
                                color: '#be123c', 
                                fontSize: { xs: '0.85rem', md: '0.95rem' },
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 1
                            }}>
                                <span>🎉</span> Get $500 off your event
                            </Typography>
                        </Box>
                    </Box>
                )}

                {/* Grid Container */}
                <Box sx={{ 
                    display: 'grid', 
                    gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, 
                    gap: { xs: 0.5, sm: 1 } 
                }}>
                    <TextField
                        sx={textFieldStyle}
                        label="Name"
                        fullWidth
                        {...formik.getFieldProps("name")}
                        error={formik.touched.name && !!formik.errors.name}
                        helperText={(formik.touched.name && formik.errors.name) || " "}
                    />
                    <TextField
                        sx={textFieldStyle}
                        label="Phone Number"
                        fullWidth
                        {...formik.getFieldProps("phone")}
                        error={formik.touched.phone && !!formik.errors.phone}
                        helperText={(formik.touched.phone && formik.errors.phone) || " "}
                    />
                    <TextField
                        sx={textFieldStyle}
                        label="Email Address"
                        fullWidth
                        {...formik.getFieldProps("email")}
                        error={formik.touched.email && !!formik.errors.email}
                        helperText={(formik.touched.email && formik.errors.email) || " "}
                    />
                    <TextField
                        select
                        label="Number of Guests"
                        fullWidth
                        sx={textFieldStyle}
                        {...formik.getFieldProps("guests")}
                        error={formik.touched.guests && !!formik.errors.guests}
                        helperText={(formik.touched.guests && formik.errors.guests) || " "}
                    >
                        {GuestCountOptions.map((option) => (
                            <MenuItem key={option} value={option} sx={{ fontSize: '0.9rem' }}>{option}</MenuItem>
                        ))}
                    </TextField>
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
                        label="Best Time to Call"
                        fullWidth
                        sx={textFieldStyle}
                        {...formik.getFieldProps("callbackTime")}
                        error={formik.touched.callbackTime && !!formik.errors.callbackTime}
                        helperText={(formik.touched.callbackTime && formik.errors.callbackTime) || " "}
                    >
                        {ScheduleYourCall.map((option) => (
                            <MenuItem key={option} value={option} sx={{ fontSize: '0.9rem' }}>{option}</MenuItem>
                        ))}
                    </TextField>

                </Box>
                <Button
                    disabled={isSubmitForm}
                    type="submit"
                    variant="contained"
                    fullWidth
                    sx={{
                        py: { xs: 0.5, md: 1.8 },
                        fontSize: { xs: '0.95rem', md: '1rem' },
                        fontWeight: '600',
                        borderRadius: '30px',
                        textTransform: 'none',
                        letterSpacing: '1px',
                        backgroundColor: '#4d5c0a',
                        '&:hover': { backgroundColor: '#991b1b' },
                        boxShadow: '0 10px 20px rgba(127, 29, 29, 0.2)'
                    }}
                >
                    {isSubmitForm ? 'Sending...' : 'Get Offer Now'}
                </Button>
                <Box sx={{ textAlign: 'center', mt: 0.5, mb: 1 }}>
                    <Typography variant="body2" sx={{ color: '#4b5563', fontWeight: 500, fontSize: { xs: '0.8rem', md: '0.875rem' } }}>
                        Our Royal Jashan Planner will call you shortly.
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#6b7280', fontStyle: 'italic', display: 'block', mt: 0.5 }}>
                        (Off-site catering only. Min. bill $5,000)
                    </Typography>
                </Box>
            </Box>
            {showSnackbar && <SnackbarAlert message="Submission Failed. Please try again." />}
        </LocalizationProvider>
    );
}