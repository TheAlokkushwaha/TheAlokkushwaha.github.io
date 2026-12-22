import Link from 'next/link'

export default function OffCanvas({ isOffCanvas, handleOffCanvas, side }: any) {
	return (
		<>
			{/* offCanvas-menu */}
			<div className={`offCanvas__info ${side === 'right' ? 'offCanvas__right' : ''} ${isOffCanvas ? 'active' : ''}`}>
					<div className="offCanvas__close-icon menu-close" onClick={handleOffCanvas}>
						<button><i className="ri-close-line" /></button>
					</div>
					<div className="offCanvas__logo mb-5">
						<h3 className="mb-0">Get in touch</h3>
					</div>
					<div className="offCanvas__side-info mb-30">
						<div className="contact-list mb-30">
							<p className="fs-6 fw-medium text-200 mb-5">Have an exciting project in mind? Let's connect and turn your vision into reality.</p>
							<div className="mb-3">
								<span className="text-400 fs-5">Phone Number</span>
								<p className="mb-0">+91-933-610-3072</p>
							</div>
							<div className="mb-3">
								<span className="text-400 fs-5">Email</span>
								<p className="mb-0">engr.alokkushwaha@gmail.com</p>
							</div>
							<div className="mb-3">
								<span className="text-400 fs-5">Linkedin</span>
								<p className="mb-0">thealokkushwaha</p>
							</div>
							<div className="mb-3">
								<span className="text-400 fs-5">Address</span>
								<p className="mb-0">RB1 672(c) railway colony, Jhansi</p>
							</div>
						</div>
						<div className="contact-list">
							<p className="text-400 fs-5 mb-2">Social</p>
							<div className="d-md-flex d-none gap-3">
								<Link href="https://leetcode.com/thealokkushwaha10/">
									<i className="ri-code-box-fill fs-18"></i>
								</Link>
								<Link href="https://twitter.com/thealokkushwah">
									<i className="ri-twitter-x-fill fs-18" />
								</Link>
								<Link href="https://www.linkedin.com/in/thealokkushwaha">
									<i className="ri-linkedin-fill fs-18" />
								</Link>
								<Link href="https://github.com/TheAlokkushwaha">
									<i className="ri-github-fill fs-18" />
								</Link>
							</div>
						</div>
					</div>
				</div>
			<div className={`offCanvas__overly ${isOffCanvas ? 'active' : ''}`}  onClick={handleOffCanvas}/>
		</>
	)
}
