// "use client";
import Image from "next/image";
// { useState }
import React from "react";
import Layout from "@/components/shared/layout";
import AccordionList from "@/_components/accordionList";
import { IoArrowForwardOutline } from "react-icons/io5";
import { BsTelephoneInbound } from "react-icons/bs";
import Carousel from "@/_components/carousel";
// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   Button,
//   Typography,
//   Box,
//   IconButton,
// } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";
// import { MdOutlineMenuBook } from "react-icons/md";
// import { Formik, Form } from "formik";
// import * as Yup from "yup";
// import axios from "axios";
// import { restaurantBuyoutMenu } from "@/shared/emailTemplate/restaurantbuyout";
import Link from "next/link";

// Form validation schema using Yup
// const validationSchema = Yup.object({
//   fullName: Yup.string().required("Full Name is required"),
//   email: Yup.string()
//     .email("Invalid email format")
//     .required("Email is required"),
// });

const ServicesPage = ()=> {
  const slides = [
    "/shared/buyout/lets-make-slide1.webp",
    "/shared/buyout/lets-make-slide2.webp",
    "/shared/buyout/lets-make-slide3.webp",
  ];

  const accordionData = [
    {
      question: "How far in advance should I book my event?",
      answer:
        "We recommend booking at least one week in advance to ensure availability and give our team enough time to prepare everything just right for your celebration.",
    },
    {
      question:
        "Can I reserve just a part of the restaurant instead of the full space?",
      answer:
        "Yes, you can reserve a section dedicated to your group. However, please note that it won't be fully private as the restaurant will remain open to other guests.",
    },
    {
      question: "Can I customize the menu for my event?",
      answer:
        "Yes, we are happy to help you customize the menu based on your preferences, dietary needs, and event type.",
    },
    {
      question:
        "Do you accommodate dietary restrictions or special meal requests?",
      answer:
        "Yes, we do our best to accommodate dietary restrictions and special meal requests with advanced notice. Just let us know your needs when booking.",
    },
    {
      question: "Can I bring my own cake or decorations?",
      answer:
        "Yes, you're welcome to bring your own cake and decorations for the event. Just inform us in advance so we can make the necessary arrangements.",
    },
  ];

    //  const [formModalOpen, setFormModalOpen] = useState(false);
  
      // const [pdfUrl, setPdfUrl] = useState("https://www.tablacatering.com/shared/RestaurantBuyout.pdf");
  
    //  const handleOpenForm = (e: any, pdfUrl: any) => {
    //   e.preventDefault();
    //   setPdfUrl(pdfUrl);
    //   setFormModalOpen(true);
    // };
  
      // Close the form modal
    // const handleCloseForm = () => {
    //   setFormModalOpen(false);
    // };
  
      // Handle form submission
      // const handleSubmit = async (values: any) => {
      //   if (values.email.trim() !== "") {
      //     const emailTemplate = restaurantBuyoutMenu(values.fullName, pdfUrl);
      //     console.log("Email template generated:", emailTemplate);
      //           console.log(pdfUrl)
  
      //     const goatResponse = await axios.post(
      //       "https://api.goatcampaign.com/v1/access-token",
      //       {
      //         tenantId: "63cd8baecbab01ef459c147c",
      //         secretKey: "89e25562-49ff-43e6-960e-e41fab71b8ba",
      //       }
      //     );
    
      //     const token = goatResponse.data?.["data"]?.["tenantToken"];
    
      //     await axios.post(
      //       "https://api.goatcampaign.com/v1/mail/send",
      //       {
      //         from: "info@tablacuisine.com",
      //         to: values.email.trim(),
      //         subject: "Your Tabla Restaurant Buyout",
      //         html: emailTemplate,
      //       },
      //       {
      //         headers: {
      //           Authorization: `Bearer ${token}`,
      //           "Content-Type": "application/json",
      //         },
      //       }
      //     );
    
      //     setFormModalOpen(false);
      //     // setThankYouModalOpen(true);
      //        window.location.href = "/thankyou";
      //   }
      // };

  return (
    <Layout>
      {/* Sub Banner */}
      <div className="relative w-full h-[150px] md:h-[250px] lg:h-[400px] overflow-hidden">
        {/* Mobile Image */}
        <Image
          className="w-full h-full object-cover block md:hidden"
          src="/shared/buyout/banner-768-by-400.webp" // 768 × 400
          fill
          priority
          alt="Mobile Sub Banner for Catering service for convention"
        />

        {/* Tablet Image */}
        <Image
          className="w-full h-full object-cover hidden md:block lg:hidden"
          src="/shared/buyout/banner-1280-by-500.webp" // 1280 × 500
          fill
          priority
          alt="Tablet Sub Banner for Catering service for convention"
        />

        {/* Desktop Image */}
        <Image
          className="w-full h-full object-cover hidden lg:block"
          src="/shared/buyout/banner-1920-by-800.webp" // 1920 × 800
          fill
          priority
          alt="Desktop Sub Banner for Catering service for convention"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent flex items-end lg:pb-20 pb-10 px-4 md:px-40">
          <div className="max-w-6xl mx-auto text-white text-center">
            <h1 className="text-2xl md:text-4xl font-bold mb-2">
              Restaurant Buyout
            </h1>
            <p className="text-gray-300 text-sm md:text-base">
              <span className="text-white">Home</span> / Restaurant Buyout
            </p>
          </div>
        </div>
      </div>

      {/* About Section */}
      <section className="about-area max-w-6xl mx-auto px-6 py-16 flex flex-col lg:flex-row items-center justify-center">
        <div className="about-left flex flex-col sm:flex-row w-full  lg:w-1/2  items-center lg:justify-start justify-center md:gap-6 gap-6">
          <Image
            className="w-50 h-100 object-cover rounded sm:rounded-[100px] about-long"
            src={"/shared/buyout/what-we-do-large.webp"}
            width={200}
            height={600}
            priority
            alt={"Convention Event Catering Services"}
          />
          <div className="flex flex-row sm:flex-col gap-4 short-img">
            <Image
              className="w-50 h-50 object-cover short-one"
              src={"/shared/buyout/what-we-do-1.webp"}
              width={200}
              height={200}
              priority
              alt={"What-We-Do-Small-1"}
            />
            <Image
              className="w-50 h-50 object-cover short-two"
              src={"/shared/buyout/what-we-do-2.webp"}
              width={200}
              height={200}
              priority
              alt={"What-We-Do-Small-2"}
            />
          </div>
        </div>

        <div className="about-right w-full lg:w-1/2">
          <div className="text-sm text-red-800 font-semibold uppercase">
            What We Do
          </div>
          <h2 className="text-2xl md:text-4xl font-bold mt-2">
            A Thoughtful Setting for Your Special Moments
          </h2>
          <p className="text-gray-700 dark:text-white mt-4">
            Make your next event unforgettable with Tabla’s flexible restaurant
            buyout options. You can book the entire restaurant for a fully
            private experience, which is ideal for birthday parties, corporate
            events, or large parties.
          </p>
          <p className="text-gray-700 dark:text-white mt-4">
            Prefer something more low-key? We offer a dedicated section within
            the restaurant for a smaller group, giving you just the right amount
            of space without missing out on the lively ambiance.
          </p>
          <p className="text-gray-700 dark:text-white my-4">
            No matter the size of your event, Tabla delivers flavorful food,
            warm hospitality, and a setting tailored to your special moments.
          </p>
        
          <Link href="/shared/RestaurantBuyout.pdf" target="_blank"
            className="cursor-pointer text-white btn-bg-dark-pink  font-medium rounded-lg text-[16px] md:text-lg px-5 py-3 inline-flex items-center flex"
          >
            Book Your Space
          </Link>
           {/* <button
            onClick={(e) => handleOpenForm(e, pdfUrl)}
            className="cursor-pointer text-white btn-bg-dark-pink  font-medium rounded-lg text-[16px] md:text-lg px-5 py-3 inline-flex items-center flex"
          >
            Book Your Space
          </button> */}
        </div>
      </section>

      {/* Wedding Section */}
      <section className="wedding-area pb-16">
        <div className="flex flex-col md:flex-row w-full wedding-inner">
          <div className="relative w-full md:w-1/2 wedding-list">
            <Image
              className="w-full h-auto object-cover small-height"
              src={"/shared/buyout/lets-make1.webp"}
              width={400}
              height={250}
              priority
              alt={"Catering services for Beverage Services"}
            />
            <div className="overlay-img text-white">
              <Image
                className="w-full h-auto object-cover small-height"
                src={"/shared/buyout/lets-make2.webp"}
                width={400}
                height={250}
                priority
                alt={"best Convention Event Catering Services"}
              />
              <div className="overlay-text">
                <h2 className="text-xl md:text-2xl font-bold mb-2">
                  Because Celebrations Deserve More Than a Corner Table
                </h2>
                <div className="border-t border-yellow-300 w-10 my-2"></div>
                <p className="text-sm md:text-base mt-3">
                  At Tabla, we assist you in celebrating your milestones by
                  offering a space that feels as special as the moment. From
                  birthdays and anniversaries to team wins and family reunions,
                  Tabla brings you room to gather, laugh, and make memories over
                  unforgettable and delicious meals.
                </p>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2 swiper-area">
            <Carousel slides={slides} />
          </div>
        </div>
      </section>

      {/* Services Area */}
      <section className="service-area max-w-6xl mx-auto px-6 pb-12 space-y-8 md:space-y-15">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center flex-col md:flex-row md:justify-between gap-2">
            <div className="text-center md:text-start">
              <div className="text-sm text-red-800 font-semibold uppercase">
                Our Services
              </div>
              <h2 className="text-2xl md:text-4xl font-bold mt-2">
                Restaurant Buyout Services
              </h2>
            </div>
            <a
              href="/contactus"
              className="text-[#a50d12] border border-[#a50d12] hover:bg-[#a50d12] hover:text-white transition  font-medium rounded text-lg px-4 py-2   inline-flex items-center flex"
            >
              Request a Callback <IoArrowForwardOutline className="ms-3" />
            </a>
          </div>
        </div>

        {/* Service 1 */}
        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/buyout/corporate.webp"}
              width={400}
              height={200}
              priority
              alt={"Buffet-Style Catering service"}
            />
          </div>
          <div className="bg-dark-pink p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h2 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Corporate Parties
            </h2>
            <p className="text-white mt-3">
              Celebrate team wins, client milestones or year-end success with a
              curated dining experience, great food and warm ambiance.
            </p>
          </div>
        </div>

        {/* Service 2 */}
        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="green-bg p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h2 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Birthday Celebrations
            </h2>
            <p className="text-white mt-3">
              Allow us to set the perfect scene for birthdays filled with
              flavor, laughter, and your loved ones.
            </p>
          </div>
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/buyout/birthday.webp"}
              width={400}
              height={200}
              priority
              alt={"Boxed Lunches"}
            />
          </div>
        </div>

        {/* Service 3 */}
        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/buyout/anniversary.webp"}
              width={400}
              height={200}
              priority
              alt={"Beverage Catering Service"}
            />
          </div>
          <div className="bg-dark-pink p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h2 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Anniversaries & Milestones
            </h2>
            <p className="text-white mt-3">
              Those two milestones and memories in a space made for meaningful
              moments where every detail celebrates love and growth.
            </p>
          </div>
        </div>

        {/* Service 4 */}
        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="green-bg p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h2 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Get-Togethers
            </h2>
            <p className="text-white mt-3">
              Catch up with old friends, post cozy family evenings, or enjoy a
              meaningful conversation over shared plates and a setting designed
              for togetherness.
            </p>
          </div>
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/buyout/get-together.webp"}
              width={400}
              height={200}
              priority
              alt={"Boxed Lunches"}
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-sec bg-gray-100 dark:bg-zinc-900">
        <div className="py-8 px-4 lg:py-10 lg:px-6 max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-5 items-center justify-center lg:justify-between">
            <div className="w-4/5 contact-left">
              <h2 className="mb-3 text-2xl lg:text-3xl text-center lg:text-left tracking-tight font-extrabold text-gray-900 dark:text-white">
                Book Your Space for an Unforgettable Gathering.
              </h2>
              <p className="font-light text-gray-500 sm:text-xl text-center lg:text-left dark:text-white">
                Contact us to check availability and customize your celebration
                at Tabla.
              </p>
            </div>
            <div className="w-1/5 text-end contact-right">
              <a
                href="/contactus"
                className=" text-white btn-bg-dark-pink   font-medium rounded-lg text-lg px-5 py-3   inline-flex items-center flex"
              >
                <BsTelephoneInbound className="me-2" /> Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Parties */}

      {/* <section className="parties-area my-18">
        <div className="max-w-6xl mx-auto px-6">
          <div className="shadow-warm border-0 bg-gradient-to-br from-cream to-card overflow-hidden">
            <div className="text-center bg-gradient-to-r from-warm-gold/10 to-deep-terracotta/10 border-b border-warm-gold/20">
              <div className="text-3xl font-bold text-deep-terracotta mb-2">
                Lunch Parties
              </div>
              <p className="text-muted-foreground">
                Restaurant Buy Out Experience
              </p>
              <div className="mx-auto text-sage-green border-sage-green/30">
                <div className="w-4 h-4 mr-1 user" />
                For 25-50 guests
              </div>
            </div>

            <div className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-deep-terracotta mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 bg-warm-gold rounded-full"></span>
                    What's Included
                  </h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-3 text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-foreground">Tables & Chairs</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-foreground">Setup & Cleanup</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-foreground">
                        Buffet Setup or Family Style (Additional Charge)
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-foreground">China, Silverware</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-foreground">2 Veg. Appetizers</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-foreground">
                        1 Non-Veg. Appetizer
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-foreground">2 Veg. Entrees</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-foreground">1 Non-Veg. Entree</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-foreground">1 Daal</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-foreground">
                        Rice, Naan, Raita, Pappaad, Pickle, Salad, Chutneys
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-foreground">1 Dessert</span>
                    </li>
                    <li className="flex items-start gap-3 text-sm">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-foreground">
                        Water, Soda, Iced Tea
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-warm-gold/5 to-deep-terracotta/5 p-6 rounded-xl border border-warm-gold/20">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <div className="w-5 h-5 text-deep-terracotta dollar" />
                        <span className="text-3xl font-bold text-deep-terracotta">
                          $40
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">
                        per person
                      </p>
                      <p className="text-xs text-spice-red font-medium">
                        + tax + 20% gratuity
                      </p>
                      <p className="text-xs text-sage-green mt-2 font-medium">
                        (Deposit required)
                      </p>
                    </div>
                  </div>

                  <div className="bg-warm-gold/30 separator" />

                  <div className="bg-muted/30 p-4 rounded-lg">
                    <div className="flex items-start gap-2 mb-3">
                      <div className="w-4 h-4 text-deep-terracotta mt-0.5 flex-shrink-0 info" />
                      <h4 className="font-medium text-deep-terracotta">
                        Additional Information
                      </h4>
                    </div>
                    <div className="space-y-2 text-xs text-muted-foreground">
                      <p>
                        <span className="font-medium">Private Events:</span>{" "}
                        $500 upcharge to make your event private. Guest count
                        minimum 75.
                      </p>
                      <div className="flex items-center gap-1 mt-2">
                        <div className="w-3 h-3 clock" />
                        <span>
                          Includes 4 hour event time: 11am-3pm or 12pm-4pm
                        </span>
                      </div>
                      <p className="text-spice-red">
                        Additional charges will apply by 30 min increments
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* FAQ Section */}
      <AccordionList accordionData={accordionData} />

         {/* <Dialog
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
            
                      <Formik
                        initialValues={{
                          fullName: "",
                          email: "",
                        }}
                        validationSchema={validationSchema}
                        onSubmit={handleSubmit}
                      >
                        {({ values, errors, touched, handleChange, handleBlur }) => (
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
                            </DialogContent>
            
                            <DialogActions sx={{ px: 3, pb: 2 }}>
                              <Button
                                color="success"
                                variant="contained"
                                className="w-full"
                                type="submit"
                                disabled={!values.fullName || !values.email}
                              >
                                Submit
                              </Button>
                            </DialogActions>
                          </Form>
                        )}
                      </Formik>
                    </Box>
                  </Dialog> */}

    </Layout>
  );
}

export default ServicesPage;