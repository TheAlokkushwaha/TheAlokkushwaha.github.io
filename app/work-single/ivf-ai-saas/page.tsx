
import Layout from "@/components/layout/Layout"
import Contact1 from "@/components/sections/Contact1"
import Link from "next/link"
export default function WorkSingle() {

	return (
		<>

			<Layout headerStyle={1} footerStyle={1}>
				<div>
					<section className="section-work-single section-padding">
						<div className="container">
							<div className="row">
								<div className="col-lg-8 mx-lg-auto mb-lg-0">
									<div className="text-center">
										<Link href="/#" className="btn btn-gradient d-inline-block text-uppercase">
											work details
										</Link>
										<h3 className="ds-3 mt-3 mb-4 text-dark">
											IVF AI – SaaS Platform
										</h3>
										<p className="text-300 fs-5 mb-0">
											Designed Gametex, an AI-powered embryology decision-support platform that helps embryologists evaluate embryos through intelligent insights and standardized assessments. Created a professional Figma UI/UX design focused on simplifying complex workflows, improving data visualization, and supporting confident clinical decision-making.
										</p>
									</div>
								</div>

								<div className="d-flex flex-wrap justify-content-center gap-4 py-8">
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Client</p>
										<h6>Gametex</h6>
									</div>
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Platform</p>
										<h6>Web Application</h6>
									</div>
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Services</p>
										<h6>UI/UX Design</h6>
									</div>
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Technology</p>
										<h6>Figma</h6>
									</div>
								</div>

								<img src="/assets/imgs/work/img-background-4.png" alt="Gametex AI Embryology Platform UI UX Design" />

								<div className="col-lg-8 mx-lg-auto mt-8">
									<h5 className="fs-5 fw-medium">Description</h5>
									<p className="text-300">
										Gametex is an AI-powered embryology decision-support platform designed to assist embryologists in embryo evaluation and laboratory workflows. The platform uses AI-assisted image analysis, morphology assessment, and predictive insights to support more consistent and standardized evaluations while keeping final clinical decisions in the hands of embryologists.
									</p>
									<p className="text-300">
										My contribution focused on designing the platform's UI/UX in Figma, creating a clean, professional, and user-friendly interface for complex embryology data. The design emphasizes clear information hierarchy, intuitive navigation, and structured data presentation to make the platform easier for embryologists to understand and use.
									</p>

									<h5 className="fs-5 fw-medium mt-4">Key Features</h5>
									<ul>
										<li>
											<p className="text-dark fw-bold">
												Embryo Image Assessment:{" "}
												<span className="text-300 fw-medium">
													Designed interface concepts for uploading and reviewing embryo images across different developmental stages.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												AI-Powered Insights:{" "}
												<span className="text-300 fw-medium">
													Structured AI-generated morphology assessments, developmental predictions, and risk indicators into clear visual sections.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Embryo Grading:{" "}
												<span className="text-300 fw-medium">
													Organized embryo grading information, including blastomere counting, fragmentation, symmetry, and ICM & TE assessment.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Human Decision Support:{" "}
												<span className="text-300 fw-medium">
													Incorporated a workflow where embryologists can review AI insights, confirm assessments, or override suggestions.
												</span>
											</p>
										</li>
									</ul>

									<h5 className="fs-5 fw-medium mt-4">Technologies Used</h5>
									<ul>
										<li>
											<p className="text-dark fw-bold">
												Design Tool:{" "}
												<span className="text-300 fw-medium">
													Figma for designing the complete web application interface and user experience.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												UI Design:{" "}
												<span className="text-300 fw-medium">
													Created clean, modern, and professional interface layouts with consistent visual elements.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												UX Design:{" "}
												<span className="text-300 fw-medium">
													Focused on intuitive navigation, structured workflows, and user-friendly interactions.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Prototyping:{" "}
												<span className="text-300 fw-medium">
													Figma prototyping for demonstrating interface flow and user interactions.
												</span>
											</p>
										</li>
									</ul>

									<h5 className="fs-5 fw-medium mt-4">Design Highlights</h5>
									<ul>
										<li>
											<p className="text-dark fw-bold">
												Professional Dashboard:{" "}
												<span className="text-300 fw-medium">
													Designed a structured interface for accessing important embryology information and platform insights.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Clear Information Hierarchy:{" "}
												<span className="text-300 fw-medium">
													Organized complex clinical data into readable sections for better understanding and accessibility.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Consistent Design System:{" "}
												<span className="text-300 fw-medium">
													Maintained consistency in typography, spacing, colors, and interface components throughout the platform.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												User-Centric Experience:{" "}
												<span className="text-300 fw-medium">
													Designed around embryologists' workflows, keeping usability and clinical decision support at the center.
												</span>
											</p>
										</li>
									</ul>
								</div>
							</div>
						</div>
					</section>
					{/*Static 1*/}
					<div className="section-static-1 position-relative overflow-hidden z-0 py-8 bg-6">
						<div className="container">
							<div className="inner">
								<div className="row align-items-center justify-content-between">
									<div className="col-lg-auto col-md-6">
										<div className="counter-item-cover counter-item">
											<div className="content text-center mx-auto d-flex align-items-center">
												<span className="ds-3 count text-primary-1 fw-medium my-0">+<span className="odometer ds-1 text-dark fw-semibold">2</span></span>
												<div className="text-start ms-2">
													<p className="fs-5 mb-0 text-300">Year of</p>
													<p className="fs-5 mb-0 fw-bold">Experience</p>
												</div>
											</div>
										</div>
									</div>
									<div className="col-lg-auto col-md-6">
										<div className="counter-item-cover counter-item">
											<div className="content text-center mx-auto d-flex align-items-center">
												<span className="ds-3 count text-primary-1 fw-medium my-0">+<span className="odometer ds-1 text-dark fw-semibold">20</span></span>
												<div className="text-start ms-2">
													<p className="fs-5 mb-0 text-300">Projects</p>
													<p className="fs-5 mb-0 fw-bold">Completed</p>
												</div>
											</div>
										</div>
									</div>
									<div className="col-lg-auto col-md-6">
										<div className="counter-item-cover counter-item">
											<div className="content text-center mx-auto d-flex align-items-center">
												<span className="ds-3 count text-primary-1 fw-medium my-0">+<span className="odometer ds-1 text-dark fw-semibold">12</span></span>
												<div className="text-start ms-2">
													<p className="fs-5 mb-0 text-300">Tools &</p>
													<p className="fs-5 mb-0 fw-bold">Technologies Used</p>
												</div>
											</div>
										</div>
									</div>
									<div className="col-lg-auto col-md-6">
										<div className="counter-item-cover counter-item">
											<div className="content text-center mx-auto d-flex align-items-center">
												<span className="ds-3 count text-primary-1 fw-medium my-0">+<span className="odometer ds-1 text-dark fw-semibold">8</span></span>
												<div className="text-start ms-2">
													<p className="fs-5 mb-0 text-300">Awards</p>
													<p className="fs-5 mb-0 fw-bold">Won Received</p>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					{/* Contact 1*/}
					<Contact1 />
				</div>

			</Layout>
		</>
	)
}