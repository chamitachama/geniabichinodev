
export const Portfolio = () => {
    return (

        <>
            <head>
                <title>Projects | Web development portfolio | Gen Iabichino</title>
            </head>
            <div className="wrapper ">
            <h1 id="portfolio-title" className="sr-only">Portfolio Projects</h1>

                <div className="flex gap-8 flex-wrap items-stretch justify-center">
                    <section className="card w-full md:w-2/4 lg:w-1/4">
                        <figure>
                            <img src="quiz-over.png" alt="quiz over game" />
                            <h3 className="m-2">Quiz Over</h3>
                            <p className="m-2">Responsive quiz game built for mobile users, designed to deliver fast and interactive gameplay. (Work in progress)</p>
                        </figure>
                        <div className="btn flex gap-2 place-content-between">
                            <a target="_blank"
                                className="see_repo btn"
                                rel="noopener noreferrer"
                                href="https://github.com/chamitachama/QuizOver"
                                aria-label="See repository for Quiz Over on GitHub" 
                                >See repo ➜
                            </a>
                            <a target="_blank"
                                className="btn custom_button border"
                                rel="noopener noreferrer"
                                href="https://quizover.geniabichino.dev"
                                > Play now
                            </a>

                        </div>
                    </section>
                    <section className="card w-full md:w-2/4 lg:w-1/4">
                        <figure>
                            <img src="cch-cover.svg" alt="Cheap Charming Houses project cover" />
                            <h3 className="m-2">Cheap Charming Houses</h3>
                            <p className="m-2">A property-discovery project running for 5 years, with an Instagram audience and a Sunday newsletter. I built the agentic layer behind it: workflows that publish to Instagram, agents that draft and fact-check the newsletter, and custom MCP tools that connect them to the house data.</p>
                            <ul className="m-2">
                                <li className="list-tag">Claude</li>
                                <li className="list-tag">MCP</li>
                                <li className="list-tag">Agent workflows</li>
                                <li className="list-tag">Automation</li>
                            </ul>
                        </figure>
                        <div className="btn flex gap-2 place-content-between">
                            <a target="_blank"
                                className="see_repo btn"
                                rel="noopener noreferrer"
                                href="https://www.instagram.com/cheap_charminghouses/"
                                aria-label="See Cheap Charming Houses on Instagram"
                                >Instagram ➜
                            </a>
                            <a target="_blank"
                                className="btn custom_button border"
                                rel="noopener noreferrer"
                                href="https://cheapcharminghouses.com"
                                > Visit site
                            </a>
                        </div>
                    </section>
                </div>
            </div>
        </>
    )
}