'use client'
import Isotope from "isotope-layout"
import Link from "next/link"
import { useCallback, useEffect, useRef, useState } from "react"

export default function PortfolioFilter() {
	// Isotope
	const isotope = useRef<Isotope | null>(null)
	const [filterKey, setFilterKey] = useState<string>("*")

	useEffect(() => {
		const timeout = setTimeout(() => {
			isotope.current = new Isotope(".masonry-active", {
				itemSelector: ".filter-item",
				percentPosition: true,
				masonry: {
					columnWidth: ".filter-item",
				},
			})
		}, 1000)

		// Cleanup on unmount
		return () => clearTimeout(timeout)
	}, [])

	useEffect(() => {
		if (isotope.current) {
			isotope.current.arrange({ filter: filterKey === "*" ? "*" : `.${filterKey}` })
		}
	}, [filterKey])

	const handleFilterKeyChange = useCallback((key: string) => () => {
		setFilterKey(key)
	}, [])

	const activeBtn = (value: string) => (value === filterKey ? "active btn btn-md btn-filter mb-2 me-2 text-uppercase" : "btn btn-md btn-filter mb-2 me-2 text-uppercase")

	return (
		<>

			<div className="container">
				<div className="text-start">
					<div className="button-group filter-button-group filter-menu-active">
						<button className={activeBtn("*")} onClick={handleFilterKeyChange("*")}>All Projects</button>	
						<button className={activeBtn("webdesign")} onClick={handleFilterKeyChange("webdesign")}>Web Design</button>
						<button className={activeBtn("brand")} onClick={handleFilterKeyChange("brand")}>Vr</button>
						<button className={activeBtn("ar")} onClick={handleFilterKeyChange("ar")}>Ar</button>
						<button className={activeBtn("ui")} onClick={handleFilterKeyChange("ui")}>UI/UX</button>
					</div>
				</div>
				<div className="row masonry-active justify-content-between mt-6">
					<div className="grid-sizer" />
					<div className="filter-item col-lg-6 col-12 brand ui">
						<div className="project-item rounded-4 overflow-hidden position-relative p-md-4 p-3 bg-white">
							<Link href="/work-single/wadia-firetruck">
								<img className="rounded-3 w-100 zoom-img" src="/assets/imgs/projects/projects-1/img-2.png" alt="infinia" />
							</Link>
							<div className="d-flex align-items-center mt-4">
								<Link href="/work-single/wadia-firetruck" className="project-card-content">
									<h3 className="fw-semibold">Wadia FireTruck</h3>
									<p>Wadia Body Builders</p>
								</Link>
								<Link href="/work-single/wadia-firetruck" className="project-card-icon icon-shape ms-auto icon-md rounded-circle">
									<i className="ri-arrow-right-up-line" />
								</Link>
							</div>
						</div>
					</div>					
					<div className="filter-item col-lg-6 col-12 ar">
						<div className="project-item rounded-4 overflow-hidden position-relative p-md-4 p-3 bg-white">
							<Link href="/work-single/putzmeister-ar">
								<img className="rounded-3 w-100 zoom-img" src="/assets/imgs/projects/projects-1/img-5.png" alt="infinia" />
							</Link>
							<div className="d-flex align-items-center mt-4">
								<Link href="/work-single/putzmeister-ar" className="project-card-content">
									<h3 className="fw-semibold">Putzmeister AR</h3>
									<p>Render ARVR Pvt. Ltd.</p>
								</Link>
								<Link href="/work-single/putzmeister-ar" className="project-card-icon icon-shape ms-auto icon-md rounded-circle">
									<i className="ri-arrow-right-up-line" />
								</Link>
							</div>
						</div>
					</div>
					<div className="filter-item col-lg-6 col-12 brand ui">
						<div className="project-item rounded-4 overflow-hidden position-relative p-md-4 p-3 bg-white">
							<Link href="/work-single/eli-lilly">
								<img className="rounded-3 w-100 zoom-img" src="/assets/imgs/projects/projects-1/img-3.png" alt="infinia" />
							</Link>
							<div className="d-flex align-items-center mt-4">
								<Link href="/work-single/eli-lilly" className="project-card-content">
									<h3 className="fw-semibold">Eli Lilly Mounjaro</h3>
									<p>Eli Lilly</p>
								</Link>
								<Link href="/work-single/eli-lilly" className="project-card-icon icon-shape ms-auto icon-md rounded-circle">
									<i className="ri-arrow-right-up-line" />
								</Link>
							</div>
						</div>
					</div>
					<div className="filter-item col-lg-6 col-12 webdesign ui">
						<div className="project-item rounded-4 overflow-hidden position-relative p-md-4 p-3 bg-white">
							<Link href="/work-single/ivf-ai-saas">
								<img className="rounded-3 w-100 zoom-img" src="/assets/imgs/projects/projects-1/img-6.png" alt="infinia" />
							</Link>
							<div className="d-flex align-items-center mt-4">
								<Link href="/work-single/ivf-ai-saas" className="project-card-content">
									<h3 className="fw-semibold">IVF AI SaaS</h3>
									<p>Gametex</p>
								</Link>
								<Link href="/work-single/ivf-ai-saas" className="project-card-icon icon-shape ms-auto icon-md rounded-circle">
									<i className="ri-arrow-right-up-line" />
								</Link>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}
