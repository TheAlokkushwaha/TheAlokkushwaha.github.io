
import Link from "next/link"

export default function Resume1() {
	return (
		<>

			<section id="resume" className="section-resume-1 position-relative pt-150 overflow-hidden" data-background="assets/imgs/projects/projects-1/background.png">
				<div className="container">
					<div className="row align-items-end">
						<div className="col-lg-7 me-auto">
							<h3 className="ds-3 mt-3 mb-3 text-primary-1">My Resume</h3>
							<span className="fs-5 fw-medium text-200">
								I believe in continuous learning and consistent growth,
								<br />
								always striving to improve my skills and deliver quality work.
							</span>
						</div>
						<div className="col-lg-auto">
							<Link href="/#contact" className="btn btn-gradient mt-lg-0 mt-5 ms-lg-auto">
								Get in touch
								<i className="ri-arrow-right-up-line" />
							</Link>
						</div>
					</div>
					<div className="row mt-6">
						<div className="col-lg-6 col-12">
							<div className="resume-card p-lg-6 p-4 mb-lg-0 mb-6">
								<div className="resume-card-header d-flex align-items-end">
									<img className="border-linear-1 border-3 pb-2 pe-2" src="/assets/imgs/resume/resume-1/icon-1.svg" alt="" />
									<h3 className="fw-semibold mb-0 border-bottom border-600 border-3 pb-2 w-100">Education</h3>
								</div>
								<div className="resume-card-body">
									<div className="resume-card-item px-4 py-3 mt-5">
										<div className="d-flex align-items-end">
											<div>
												<p className="fw-extra-bold text-linear-1 mb-2">2022-2023</p>
												<h5>Smart India Hackathon Winner</h5>
												<p className="text-300 mb-0">National Level Achievement</p>
											</div>
											<h3 className="text-linear-1 ms-auto fw-semibold">2<span className="fs-4 fw-bold">/2</span></h3>
										</div>
									</div>
									<div className="resume-card-item px-4 py-3 mt-5">
										<div className="d-flex align-items-end">
											<div>
												<p className="fw-extra-bold text-linear-1 mb-2">2020-2024</p>
												<h5>Bachelor of Technology (B.Tech)</h5>
												<p className="text-300 mb-0">ABES Institute of Technology</p>
											</div>
											<h3 className="text-linear-1 ms-auto fw-semibold">70<span className="fs-4 fw-bold">%</span></h3>
										</div>
									</div>
									<div className="resume-card-item px-4 py-3 mt-5">
										<div className="d-flex align-items-end">
											<div>
												<p className="fw-extra-bold text-linear-1 mb-2">2019-2020</p>
												<h5>Intermediate (12th)</h5>
												<p className="text-300 mb-0">S.V.M Inter Collage</p>
											</div>
											<h3 className="text-linear-1 ms-auto fw-semibold">76<span className="fs-4 fw-bold">%</span></h3>
										</div>
									</div>
									<div className="resume-card-item px-4 py-3 mt-5">
										<div className="d-flex align-items-end">
											<div>
												<p className="fw-extra-bold text-linear-1 mb-2">2017-2018</p>
												<h5>High School (10th)</h5>
												<p className="text-300 mb-0">Jacob High School</p>
											</div>
											<h3 className="text-linear-1 ms-auto fw-semibold">78<span className="fs-4 fw-bold">%</span></h3>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div className="col-lg-6 col-12">
							<div className="resume-card p-lg-6 p-4 h-100">
								<div className="resume-card-header d-flex align-items-end">
									<img className="border-linear-1 border-3 pb-2 pe-2" src="/assets/imgs/resume/resume-1/icon-2.svg" alt="" />
									<h3 className="fw-semibold mb-0 border-bottom border-600 border-3 pb-2 w-100">Experience</h3>
								</div>
								<div className="resume-card-body">
									<div className="resume-card-item px-4 py-3 mt-5">
										<p className="fw-extra-bold text-linear-1 mb-2">2025 - Present</p>
										<h5>Unity Developer</h5>
										<p className="text-300 mb-0">Render ARVR Pvt. Ltd.</p>
									</div>
									<div className="resume-card-item px-4 py-3 mt-5">
										<p className="fw-extra-bold text-linear-1 mb-2">2024 - 2025</p>
										<h5>Unity Developer Intern</h5>
										<p className="text-300 mb-0">UPC Software Solution</p>
									</div>
									<div className="resume-card-item px-4 py-3 mt-5">
										<p className="fw-extra-bold text-linear-1 mb-2">2023-2024</p>
										<h5>Freelance Ar/Vr Developer</h5>
										<p className="text-300 mb-0">Self-Employed</p>
									</div>
									<div className="resume-card-item px-4 py-3 mt-4">
										<p className="fw-extra-bold text-linear-1 mb-2">2022 - 2023</p>
										<h5>Smart India Hackathon</h5>
										<p className="text-300 mb-0">Winner</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="scroll-move-right position-relative pb-160 pt-lg-150">
					<div className="d-flex align-items-center gap-5 wow img-custom-anim-top position-absolute top-50 start-50 translate-middle">
						<h3 className="stroke fs-150 text-uppercase text-white">Unity . AR/VR</h3>
					</div>
				</div>
			</section>

		</>
	)
}
