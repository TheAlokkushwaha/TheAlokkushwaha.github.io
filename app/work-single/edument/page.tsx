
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
											EDUMENT – Education App
										</h3>
										<p className="text-300 fs-5 mb-0">
											Developed EDUMENT, an interactive educational Android application featuring immersive 3D visualizations of human anatomy, the solar system, chemistry, and historical concepts. Integrated AR technology to make learning more engaging through interactive exploration and visual experiences.
										</p>
									</div>
								</div>

								<div className="d-flex flex-wrap justify-content-center gap-4 py-8">
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Client</p>
										<h6>Personal</h6>
									</div>
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Platform</p>
										<h6>Android</h6>
									</div>
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Services</p>
										<h6>AR Development</h6>
									</div>
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Technology</p>
										<h6>Unity & Vuforia</h6>
									</div>
								</div>

								<img src="/assets/imgs/work/img-background-7.png" alt="EDUMENT Interactive AR Education App" />

								<div className="col-lg-8 mx-lg-auto mt-8">
									<h5 className="fs-5 fw-medium">Description</h5>
									<p className="text-300">
										EDUMENT is an interactive educational Android application designed to make learning more engaging through Augmented Reality and 3D visualization. The application allows students to explore complex educational concepts, including human anatomy, the solar system, chemistry, and historical topics through interactive 3D models and visual experiences. By combining educational content with AR technology, the app provides an engaging way to understand and explore different subjects.
									</p>

									<h5 className="fs-5 fw-medium mt-4">Key Features</h5>
									<ul>
										<li>
											<p className="text-dark fw-bold">
												Interactive 3D Learning:{" "}
												<span className="text-300 fw-medium">
													Explore educational concepts through detailed and interactive 3D models.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Human Anatomy Visualization:{" "}
												<span className="text-300 fw-medium">
													Discover human body structures through immersive 3D anatomical models.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Solar System Exploration:{" "}
												<span className="text-300 fw-medium">
													Explore planets and understand the solar system through interactive visualizations.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Chemistry Learning:{" "}
												<span className="text-300 fw-medium">
													Visualize chemistry-related concepts through interactive 3D educational content.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Historical Concepts:{" "}
												<span className="text-300 fw-medium">
													Experience historical topics through engaging visual and interactive learning content.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Augmented Reality Integration:{" "}
												<span className="text-300 fw-medium">
													Brings educational models into the real world, creating an immersive learning experience.
												</span>
											</p>
										</li>
									</ul>

									<h5 className="fs-5 fw-medium mt-4">Technologies Used</h5>
									<ul>
										<li>
											<p className="text-dark fw-bold">
												Game Engine:{" "}
												<span className="text-300 fw-medium">
													Unity 3D for developing interactive educational experiences and 3D visualizations.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Programming:{" "}
												<span className="text-300 fw-medium">
													C# for application logic, interactions, and educational content functionality.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												AR Integration:{" "}
												<span className="text-300 fw-medium">
													Vuforia Engine for marker-based Augmented Reality experiences.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												3D Visualization:{" "}
												<span className="text-300 fw-medium">
													Interactive 3D models for visualizing anatomy, astronomy, chemistry, and historical concepts.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Platform:{" "}
												<span className="text-300 fw-medium">
													Android application development for accessible mobile learning.
												</span>
											</p>
										</li>
									</ul>

									<h5 className="fs-5 fw-medium mt-4">Design Highlights</h5>
									<ul>
										<li>
											<p className="text-dark fw-bold">
												Educational Interface:{" "}
												<span className="text-300 fw-medium">
													Designed an intuitive interface for easy navigation across different learning subjects.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Immersive Visualization:{" "}
												<span className="text-300 fw-medium">
													Engaging 3D visualizations that simplify complex educational concepts.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Interactive AR Experience:{" "}
												<span className="text-300 fw-medium">
													Seamlessly combines digital 3D content with the real-world environment.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Student-Friendly Learning:{" "}
												<span className="text-300 fw-medium">
													Focused on making educational content accessible, engaging, and easy to understand.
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