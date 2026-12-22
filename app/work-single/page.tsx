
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
											AI-Powered VR Medical Training Simulator
										</h3>
										<p className="text-300 fs-5 mb-0">
											Developed an AI-powered VR medical training simulator that helps new doctors practice patient communication through realistic, emotion-driven conversations using Gemini AI, Speech-to-Text, and Text-to-Speech.
										</p>
									</div>
								</div>

								<div className="d-flex flex-wrap justify-content-center gap-4 py-8">
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Client</p>
										<h6>Medical Training Project</h6>
									</div>
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Platform</p>
										<h6>Meta Quest VR</h6>
									</div>
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Category</p>
										<h6>Medical Simulation</h6>
									</div>
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Services</p>
										<h6>AI-Powered VR Development</h6>
									</div>
									<div className="bg-6 px-5 py-3 rounded-2">
										<p className="text-300 mb-0">Technology</p>
										<h6>Unity & Gemini AI</h6>
									</div>
								</div>

								<img src="/assets/imgs/work/img-background.png" alt="AI-Powered VR Medical Training Simulator" />

								<div className="col-lg-8 mx-lg-auto mt-8">
									<h5 className="fs-5 fw-medium">Description</h5>
									<p className="text-300">
										This project is an AI-powered VR medical training simulator designed to help new doctors improve their patient communication and handling skills. Doctors can select different patient profiles based on gender, age, medical condition, and emotional behavior, such as angry, calm, frustrated, or depressed. Google Gemini AI generates realistic patient responses based on the selected characteristics, creating dynamic doctor-patient conversations. Text-to-Speech converts AI responses into audio, while character lip-sync brings virtual patients to life. Speech-to-Text captures the doctor's spoken responses and sends them back to Gemini AI, enabling continuous, interactive conversations.
									</p>

									<h5 className="fs-5 fw-medium mt-4">Key Features</h5>
									<ul>
										<li>
											<p className="text-dark fw-bold">
												Patient Customization:
												<span className="text-300 fw-medium">
													Select patient profiles based on gender, age, medical condition, and emotional behavior.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												AI-Powered Conversations:
												<span className="text-300 fw-medium">
													Integrated Gemini AI to generate realistic and context-aware patient responses during doctor-patient interactions.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Emotion-Based Behavior:
												<span className="text-300 fw-medium">
													Simulates different patient personalities, including angry, calm, frustrated, and depressed behaviors.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Text-to-Speech & Lip Sync:
												<span className="text-300 fw-medium">
													Converts AI-generated responses into audio and synchronizes virtual patient character lip movements with speech.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Speech-to-Text Integration:
												<span className="text-300 fw-medium">
													Captures the doctor's voice, converts it into text, and sends it to Gemini AI to continue the conversation.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Interactive VR Training:
												<span className="text-300 fw-medium">
													Provides an immersive environment where doctors can practice communication and patient-handling skills.
												</span>
											</p>
										</li>
									</ul>

									<h5 className="fs-5 fw-medium mt-4">Technologies Used</h5>
									<ul>
										<li>
											<p className="text-dark fw-bold">
												Game Engine:
												<span className="text-300 fw-medium">
													Unity 3D for developing the immersive VR medical training environment.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Programming:
												<span className="text-300 fw-medium">
													C# for implementing application logic, interactions, and conversation management.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												AI Integration:
												<span className="text-300 fw-medium">
													Google Gemini API for generating dynamic, emotion-based patient responses.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Text-to-Speech:
												<span className="text-300 fw-medium">
													Gemini TTS for converting AI-generated patient responses into natural speech.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Speech Recognition:
												<span className="text-300 fw-medium">
													Speech-to-Text integration for capturing and converting doctor's voice input into text.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												VR Integration:
												<span className="text-300 fw-medium">
													Meta XR SDK for immersive patient interactions on Meta Quest headsets.
												</span>
											</p>
										</li>
									</ul>

									<h5 className="fs-5 fw-medium mt-4">Design Highlights</h5>
									<ul>
										<li>
											<p className="text-dark fw-bold">
												Realistic Patient Characters:
												<span className="text-300 fw-medium">
													Interactive virtual patients with different appearances and emotional behaviors.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Emotion-Driven Interactions:
												<span className="text-300 fw-medium">
													Dynamic conversations that adapt to selected patient personalities and doctor responses.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Natural Voice Interaction:
												<span className="text-300 fw-medium">
													Integrated speech recognition, voice generation, and lip-sync for realistic conversations.
												</span>
											</p>
										</li>
										<li>
											<p className="text-dark fw-bold">
												Immersive Learning Environment:
												<span className="text-300 fw-medium">
													Designed to provide practical patient communication training through interactive VR experiences.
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
												<span className="ds-3 count text-primary-1 fw-medium my-0">+<span className="odometer ds-1 text-dark fw-semibold">12</span></span>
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
												<span className="ds-3 count text-primary-1 fw-medium my-0">+<span className="odometer ds-1 text-dark fw-semibold">250</span></span>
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
												<span className="ds-3 count text-primary-1 fw-medium my-0">+<span className="odometer ds-1 text-dark fw-semibold">680</span></span>
												<div className="text-start ms-2">
													<p className="fs-5 mb-0 text-300">Satisfied</p>
													<p className="fs-5 mb-0 fw-bold">Happy Clients</p>
												</div>
											</div>
										</div>
									</div>
									<div className="col-lg-auto col-md-6">
										<div className="counter-item-cover counter-item">
											<div className="content text-center mx-auto d-flex align-items-center">
												<span className="ds-3 count text-primary-1 fw-medium my-0">+<span className="odometer ds-1 text-dark fw-semibold">18</span></span>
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