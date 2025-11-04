'use client';

import { Box } from '@mui/material';
import { Button } from "@mui/material";
import { TextField } from "@mui/material";
import dayjs, { Dayjs } from "dayjs";
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from "yup";
import axios from 'axios';
import { PhoneNumberUtil } from "google-libphonenumber";
import { useRouter } from "next/navigation"; 
import SnackbarAlert from "@/shared/alert"; 
const phoneUtil = PhoneNumberUtil.getInstance();


export default function Form() {

    const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null);
    const [open, setOpen] = useState(false); 
    const [isSubmitForm, setSubmitForm] = useState(false);
    const [showSnackbar, setShowSnackbar] = useState(false);
    const [currentUrl, setCurrentUrl] = useState<string | null>(null);
    const router = useRouter();

    useEffect(() => {
        const url = localStorage.getItem('initial_url');
        setCurrentUrl(url);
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
                        const parsedNumber = phoneUtil.parseAndKeepRawInput(value, "US"); 
                        return phoneUtil.isValidNumber(parsedNumber);
                    } catch (error) {
                        console.log("Phone number parsing error:", error);
                        return false;
                    }
                }),
            eventType: Yup.string().required("Event type is required"),
            guests: Yup.number()
                .positive("Must be a positive number")
                .integer("Must be a whole number")
                .required("Number of guests is required")
                .typeError("Must be a number"), 
            eventDate: Yup.date().required("Event date is required").nullable(),
        }),
        onSubmit: async (values, form) => {
            console.log("Form Data:", values);

            try {
                setSubmitForm(true);

                const data = {
                    name: {
                        firstName: values.name
                    },
                    contact: {
                        email: values.email,
                        phone: {
                            dialCode: 0, 
                            iso2: "string",
                            country: "string",
                            number: values.phone
                        },
                    },
                    message: `Event Type: ${values.eventType}, Guests: ${values.guests}`, 
                    subFields: {
                        address: values.location,
                        eventDate: values.eventDate,
                        eventType: values.eventType, 
                        guests: values.guests,
                        url: currentUrl
                    }
                }

            const response = await axios.post(
                "https://api.tablacuisine.com/api/website/query", 
                { ...data, type: 'CATERING_CONTACT_US' }
            );

            if (response && response.status === 200) { 
                setShowSnackbar(true);
                form.resetForm();
                setSelectedDate(null); 
                router.push("/thankyou"); 
            }

            } catch (error) {
                console.error("Submission error:", error);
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
                // Removed inline styling for better practice, relying on utility classes
                className="flex flex-col gap-5 max-w-md mx-auto" 
            >
                <h2 className="text-2xl font-bold text-red-900 text-center uppercase tracking-[.08em]">
                    Request A Quote
                </h2>
                <div className="w-16 h-1 bg-red-900 mx-auto mt-0 mb-1"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    
                    {/* Name */}
                    <TextField
                        label="Name"
                        variant="outlined"
                        fullWidth
                        {...formik.getFieldProps("name")}
                        error={formik.touched.name && Boolean(formik.errors.name)}
                        helperText={formik.touched.name && formik.errors.name}
                    />

                    {/* Location */}
                    <TextField
                        label="Location of Event"
                        variant="outlined"
                        fullWidth
                        {...formik.getFieldProps("location")}
                        error={formik.touched.location && Boolean(formik.errors.location)}
                        helperText={formik.touched.location && formik.errors.location}
                    />

                    {/* Email */}
                    <TextField
                        label="Email"
                        variant="outlined"
                        fullWidth
                        type="email"
                        {...formik.getFieldProps("email")}
                        error={formik.touched.email && Boolean(formik.errors.email)}
                        helperText={formik.touched.email && formik.errors.email}
                    />

                    {/* Phone Number */}
                    <TextField
                        label="Phone Number"
                        variant="outlined"
                        fullWidth
                        {...formik.getFieldProps("phone")}
                        error={formik.touched.phone && Boolean(formik.errors.phone)}
                        helperText={formik.touched.phone && formik.errors.phone}
                    />

                    {/* Type of Event */}
                    <TextField
                        label="Type of Event"
                        variant="outlined"
                        fullWidth
                        {...formik.getFieldProps("eventType")}
                        error={formik.touched.eventType && Boolean(formik.errors.eventType)}
                        helperText={formik.touched.eventType && formik.errors.eventType}
                    />

                    {/* Number of Guests */}
                    <TextField
                        label="Number of Guests"
                        variant="outlined"
                        fullWidth
                        type="number"
                        {...formik.getFieldProps("guests")}
                        error={formik.touched.guests && Boolean(formik.errors.guests)}
                        helperText={formik.touched.guests && formik.errors.guests}
                    />
                </div>
                
                {/* Event Date Picker */}
                <DatePicker
                    label="Event Date"
                    open={open}
                    onOpen={() => setOpen(true)}
                    onClose={() => setOpen(false)}
                    value={selectedDate}
                    onChange={(newDate: Dayjs | null) => {
                        setSelectedDate(newDate);
                        // Store date in 'YYYY-MM-DD' format for API
                        formik.setFieldValue("eventDate", newDate ? dayjs(newDate).format("YYYY-MM-DD") : null); 
                        setOpen(false);
                    }}
                    slotProps={{
                        textField: {
                            fullWidth: true,
                            onClick: () => setOpen(true),
                            error: formik.touched.eventDate && Boolean(formik.errors.eventDate),
                            helperText: formik.touched.eventDate && formik.errors.eventDate,
                        },
                    }}
                />


                <Button 
                    disabled={isSubmitForm} 
                    type="submit" 
                    variant="contained"
                    sx={{
                        backgroundColor: '#b91c1c', 
                        '&:hover': {
                            backgroundColor: '#991b1b',
                        },
                        mt: 1, // Margin Top
                        py: 1.5,
                        textTransform: 'uppercase',
                        fontWeight: 'bold'
                    }}
                >
                    {isSubmitForm ? 'Submitting...' : 'Submit'}
                </Button>
            </Box>

            {showSnackbar && <SnackbarAlert message="Query Sent Successfully!" />}

        </LocalizationProvider>
    )
}