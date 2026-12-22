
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
											Ferty9 IVF – VR Walkthrough
										</h3>
										<p className="text-300 fs-5 mb-0">
											Developed an immersive VR hospital walkthrough for Ferty9 IVF, featuring interactive navigation, highlighted laboratory equipment, and informative demonstrations to enhance patient understanding.
										</p>
									</div>
								</div>
								<div className="d-flex flex-wrap justify-content-center gap-4 py-8">
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Client</p>
										<h6>Ferty9</h6>
									</div>
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Platform</p>
										<h6>Meta Quest VR</h6>
									</div>
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Services</p>
										<h6>VR Walkthrough</h6>
									</div>
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Technology</p>
										<h6>Unity & Gemini AI</h6>
									</div>
								</div>
								<img src="/assets/imgs/work/img-background-5.png" alt="VR Walkthrough" />
								<div className="col-lg-8 mx-lg-auto mt-8">
									<h5 className="fs-5 fw-medium">Description</h5>
									<p className="text-300">
										Developed an immersive VR walkthrough for Ferty9 IVF Hospital, allowing users to explore hospital spaces and advanced embryology labs through Auto and Manual navigation modes. The experience features interactive equipment demonstrations, highlighting devices like incubators and explaining their functions to help users understand IVF laboratory procedures.
									</p>

									<h5 className="fs-5 fw-medium mt-4">Key Features</h5>
									<ul>
										<li>
											<p className="text-dark fw-bold">Dual Navigation Modes: <span className="text-300 fw-medium">Provides Auto and Manual modes for guided and user-controlled exploration.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Interactive VR Walkthrough: <span className="text-300 fw-medium">Allows users to explore hospital spaces and IVF laboratory environments.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Equipment Highlighting: <span className="text-300 fw-medium">Highlights laboratory equipment during introductions to draw user attention.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Equipment Information: <span className="text-300 fw-medium">Explains the purpose and functionality of devices such as incubators.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Immersive Learning: <span className="text-300 fw-medium">Helps users understand IVF laboratory environments through interactive 3D visualization.</span></p>
										</li>
									</ul>

									<h5 className="fs-5 fw-medium mt-4">Technologies Used</h5>
									<ul>
										<li>
											<p className="text-dark fw-bold">Game Engine: <span className="text-300 fw-medium">Unity 3D for developing the immersive VR walkthrough.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Programming: <span className="text-300 fw-medium">C# for navigation, interactions, and application logic.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">VR SDK: <span className="text-300 fw-medium">Meta XR SDK for immersive VR functionality and interactions.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">3D Visualization: <span className="text-300 fw-medium">3D environment setup for hospital interiors and laboratory spaces.</span></p>
										</li>
									</ul>

									<h5 className="fs-5 fw-medium mt-4">Design Highlights</h5>
									<ul>
										<li>
											<p className="text-dark fw-bold">Realistic Environments: <span className="text-300 fw-medium">Detailed visualization of hospital interiors and embryology labs.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Dual Navigation: <span className="text-300 fw-medium">Simple controls for Auto and Manual exploration.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Visual Highlighting: <span className="text-300 fw-medium">Highlights equipment during introductions for better understanding.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Informative UI: <span className="text-300 fw-medium">Displays equipment names, descriptions, and functionality.</span></p>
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