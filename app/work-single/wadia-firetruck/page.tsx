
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
											Wadia Group – Fire Safety & Training Simulation
										</h3>
										<p className="text-300 fs-5 mb-0">
											Developed an interactive VR fire safety training application to simulate fire truck operations, firefighting equipment, and essential emergency response procedures.
										</p>
									</div>
								</div>
								<div className="d-flex flex-wrap justify-content-center gap-4 py-8">
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Client</p>
										<h6>Wadia Group</h6>
									</div>
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Platform</p>
										<h6>Meta Quest VR</h6>
									</div>
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Services</p>
										<h6>VR Training</h6>
									</div>
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Technology</p>
										<h6>Unity & Gemini AI</h6>
									</div>
								</div>
								<img src="/assets/imgs/work/img-background-1.png" alt="Training Simulation" />
								<div className="col-lg-8 mx-lg-auto mt-8">
									<h5 className="fs-5 fw-medium">Description</h5>
									<p className="text-300">
										The project is an interactive VR-based fire truck training application designed to provide an immersive learning experience. Users begin by selecting their preferred language, followed by choosing a fire truck and a training module, such as Vehicle Overview, Firefighting Equipment, Water Filling, or Pump Operation. The application supports multiple fire truck models and provides realistic, hands-on training simulations.									</p>
									<h5 className="fs-5 fw-medium mt-4">Key Features</h5>
									<ul>
										<li>
											<p className="text-dark fw-bold">Language Selection: <span className="text-300 fw-medium">Allows users to select their preferred language for a comfortable training experience.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Multiple Truck Selection: <span className="text-300 fw-medium">Provides options to select different fire truck models, with support for up to five trucks.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Module-Based Training: <span className="text-300 fw-medium">Offers dedicated training modules such as Vehicle Overview, Firefighting Equipment, Water Filling, and Pump Operation.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Interactive VR Experience: <span className="text-300 fw-medium">Enables users to interact with truck components and equipment in an immersive virtual environment.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Realistic Simulation: <span className="text-300 fw-medium">Simulates fire truck operations and equipment functionality to provide practical, hands-on training.</span></p>
										</li>
									</ul>
									<h5 className="fs-5 fw-medium mt-4">Technologies Used</h5>
									<ul>
										<li>
											<p className="text-dark fw-bold">Game Engine: <span className="text-300 fw-medium">Unity 3D for developing immersive VR training environments and interactive simulations.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">VR SDK: <span className="text-300 fw-medium">Meta XR All-in-One SDK for Meta Quest integration and VR interactions.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Programming: <span className="text-300 fw-medium">C# for implementing gameplay mechanics, user interactions, and training logic.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Interaction System: <span className="text-300 fw-medium">Oculus Interaction SDK for hand tracking, grabbing, and interactive equipment controls.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">3D Modeling: <span className="text-300 fw-medium">Blender for creating and preparing 3D assets and environments.</span></p>
										</li>
									</ul>
									<h5 className="fs-5 fw-medium mt-4">Design Highlights</h5>
									<ul>
										<li>
											<p className="text-dark fw-bold">User-Friendly Navigation: <span className="text-300 fw-medium">Simple and intuitive navigation for language, truck, and module selection.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Interactive Training: <span className="text-300 fw-medium">Hands-on VR interactions for operating equipment and understanding vehicle functionality.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Multilingual Support: <span className="text-300 fw-medium">Language options to make training accessible to different users.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Scalable Architecture: <span className="text-300 fw-medium">Designed to support additional fire truck models and training modules in the future.</span></p>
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