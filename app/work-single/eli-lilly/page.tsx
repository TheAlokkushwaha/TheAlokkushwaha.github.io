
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
											Eli Lilly – AI-Powered VR Workspace Optimization
										</h3>
										<p className="text-300 fs-5 mb-0">
											Developed an interactive VR workspace integrated with Google Gemini AI to analyze lighting, humidity, and space utilization, providing intelligent optimization insights.
										</p>
									</div>
								</div>
								<div className="d-flex flex-wrap justify-content-center gap-4 py-8">
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Client</p>
										<h6>Eli Lilly</h6>
									</div>
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Platform</p>
										<h6>Meta Quest VR</h6>
									</div>
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Services</p>
										<h6>AI-VR Development</h6>
									</div>
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Technology</p>
										<h6>Unity & Gemini AI</h6>
									</div>
								</div>
								<img src="/assets/imgs/work/img-background-3.png" alt="AI-Powered VR Workspace Optimization" />
								<div className="col-lg-8 mx-lg-auto mt-8">
									<h5 className="fs-5 fw-medium">Description</h5>
									<p className="text-300">
										Developed an AI-powered VR workspace optimization application that allows users to design and explore virtual workspaces. Users capture images of the designed space from multiple angles and analyze them using Google Gemini AI. The AI evaluates factors such as space utilization, lighting conditions, humidity, and environmental efficiency, displaying detailed insights through an interactive UI to support better workspace planning and optimization.</p>
									<h5 className="fs-5 fw-medium mt-4">Key Features</h5>
									<ul>
										<li>
											<p className="text-dark fw-bold">Interactive Workspace Design: <span className="text-300 fw-medium">Create and explore virtual office spaces in an immersive 3D environment.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Multi-Angle Image Capture: <span className="text-300 fw-medium">Capture workspace images from different perspectives for detailed analysis.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">AI-Powered Analysis: <span className="text-300 fw-medium">Integrated Google Gemini AI to analyze workspace conditions and provide intelligent insights.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Environmental Assessment: <span className="text-300 fw-medium">Evaluates lighting, humidity, space utilization, and overall workspace conditions.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Analytics Dashboard: <span className="text-300 fw-medium">Displays AI-generated analysis and optimization suggestions through an intuitive UI.</span></p>
										</li>
									</ul>
									<h5 className="fs-5 fw-medium mt-4">Technologies Used</h5>
									<ul>
										<li>
											<p className="text-dark fw-bold">Game Engine: <span className="text-300 fw-medium">Unity 3D for developing the interactive VR workspace environment.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">AI Integration: <span className="text-300 fw-medium">Google Gemini API for intelligent workspace analysis.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Programming: <span className="text-300 fw-medium">C# for workspace interactions, image capture, and application logic.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">3D Environment: <span className="text-300 fw-medium">Unity 3D tools for designing and visualizing virtual office spaces.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Image Processing: <span className="text-300 fw-medium">Multi-angle image capture and image-based AI analysis.</span></p>
										</li>
									</ul>
									<h5 className="fs-5 fw-medium mt-4">Design Highlights</h5>
									<ul>
										<li>
											<p className="text-dark fw-bold">Immersive Workspace Visualization: <span className="text-300 fw-medium">Realistic 3D workspace environments for interactive exploration.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Multi-Perspective Analysis: <span className="text-300 fw-medium">Capture workspace views from different angles for comprehensive assessment.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">AI-Driven Insights: <span className="text-300 fw-medium">Present Gemini-generated workspace analysis in an easy-to-understand UI.</span></p>
										</li>
										<li>
											<p className="text-dark fw-bold">Clean Analytics Interface: <span className="text-300 fw-medium">Organized presentation of lighting, humidity, space utilization, and optimization insights.</span></p>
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