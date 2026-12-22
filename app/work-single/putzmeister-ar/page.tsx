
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
											Putzmeister – AR Application
										</h3>
										<p className="text-300 fs-5 mb-0">
											Developed a android-based Augmented Reality application for Putzmeister to demonstrate the operation and maintenance of advanced concrete machinery through interactive 3D models, realistic sound effects, and immersive simulations.
										</p>
									</div>
								</div>

								<div className="d-flex flex-wrap justify-content-center gap-4 py-8">
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Client</p>
										<h6>Putzmeister</h6>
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

								<img src="/assets/imgs/work/img-background-2.png" alt="Putzmeister AR Application" />

								<div className="col-lg-8 mx-lg-auto mt-8">
									<h5 className="fs-5 fw-medium">Description</h5>
									<p className="text-300">
										The Putzmeister AR application is designed to demonstrate the functionality and maintenance of advanced concrete machinery using Augmented Reality. Users can explore interactive 3D equipment models, understand machine operations, and experience simulated real-world tasks through a android-based interface.
									</p>

									<h5 className="fs-5 fw-medium mt-4">Key Features</h5>
									<ul>
										<li>
											<p className="text-dark fw-bold">
												Interactive 3D Models:{" "}
												<span className="text-300 fw-medium">
													Explore detailed 3D models of concrete pumps and boom pumps.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Machine Operation Simulation:{" "}
												<span className="text-300 fw-medium">
													Simulate engine operation, pump activation, and equipment functionality.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Maintenance Training:{" "}
												<span className="text-300 fw-medium">
													Demonstrate machine maintenance procedures and inspection tasks.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Realistic Sound Effects:{" "}
												<span className="text-300 fw-medium">
													Integrated audio feedback for a more immersive experience.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Augmented Reality Experience:{" "}
												<span className="text-300 fw-medium">
													Brings machinery models into the real world for interactive exploration.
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
													Unity 3D for developing interactive AR experiences and simulations.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Programming:{" "}
												<span className="text-300 fw-medium">
													C# for application logic, interactions, and simulation functionality.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												AR Integration:{" "}
												<span className="text-300 fw-medium">
													Vuforia Engine for Augmented Reality tracking and 3D model visualization.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												3D Visualization:{" "}
												<span className="text-300 fw-medium">
													Interactive concrete machinery models with realistic animations.
												</span>
											</p>
										</li>
									</ul>

									<h5 className="fs-5 fw-medium mt-4">Design Highlights</h5>
									<ul>
										<li>
											<p className="text-dark fw-bold">
												User-Friendly Interface:{" "}
												<span className="text-300 fw-medium">
													Simple and intuitive controls for smooth interaction.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Realistic Simulations:{" "}
												<span className="text-300 fw-medium">
													Interactive machine operations with realistic visual and audio feedback.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Immersive AR Visualization:{" "}
												<span className="text-300 fw-medium">
													Seamless integration of digital machinery models into real-world environments.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Training-Focused Experience:{" "}
												<span className="text-300 fw-medium">
													Designed to simplify equipment learning, operation, and maintenance demonstrations.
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