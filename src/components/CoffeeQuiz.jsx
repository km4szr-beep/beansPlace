import { useState } from "react";
import Badge from "./ui/Badge";
import Button from "./ui/Button";
import ScrollReveal from "./ui/ScrollReveal";
import Separator from "./ui/Separator";

const flavorOptions = [
    {
        value: "fruity",
        label: "Bright & fruity",
        description: "Citrus, berries, and lively fruit",
    },
    {
        value: "smooth",
        label: "Smooth & nutty",
        description: "Caramel, nuts, and a mellow finish",
    },
    {
        value: "floral",
        label: "Floral & sweet",
        description: "Delicate florals and fragrant sweetness",
    },
    {
        value: "bold",
        label: "Bold & spicy",
        description: "Deep cocoa, warm spice, and roast",
    },
];

const acidityOptions = [
    {
        value: 1,
        label: "Low",
        description: "Mellow and gentle",
    },
    {
        value: 3,
        label: "Medium",
        description: "Balanced and rounded",
    },
    {
        value: 5,
        label: "High",
        description: "Bright and crisp",
    },
];

const tastingMetrics = [
    { key: "aroma", label: "Aroma" },
    { key: "aftertaste", label: "Aftertaste" },
    { key: "body", label: "Body" },
    { key: "sweetness", label: "Sweetness" },
    { key: "acidity", label: "Acidity" },
];

function getMetricLabel(value) {
    if (value <= 2) return "Low";
    if (value <= 4) return "Medium";
    return "High";
}

function rankProducts(products, flavor, acidity) {
    return products
        .filter((product) => Number.isFinite(product.acidity))
        .map((product) => ({
            ...product,
            flavorMatch: product.flavorProfiles.includes(flavor),
            acidityDistance: Math.abs(product.acidity - acidity),
        }))
        .sort(
            (a, b) =>
                Number(b.flavorMatch) - Number(a.flavorMatch) ||
                a.acidityDistance - b.acidityDistance,
        )
        .slice(0, 3);
}

export default function CoffeeQuiz({ products, addToCart }) {
    const [selectedFlavor, setSelectedFlavor] = useState("");
    const [selectedAcidity, setSelectedAcidity] = useState(null);
    const [submitted, setSubmitted] = useState(false);

    const recommendations =
        submitted && selectedFlavor && selectedAcidity !== null
            ? rankProducts(products, selectedFlavor, selectedAcidity)
            : [];

    function handleSubmit(event) {
        event.preventDefault();
        if (!selectedFlavor || selectedAcidity === null) return;
        setSubmitted(true);
    }

    return (
        <section className="coffee-quiz-section" id="coffee-quiz">
            <div className="coffee-quiz-inner">
                <ScrollReveal animation="fadeup" className="coffee-quiz-heading">
                    <Badge variant="accent" className="mb-4">
                        Find your favorite
                    </Badge>
                    <h2 className="coffee-quiz-title">Your kind of coffee</h2>
                    <p className="coffee-quiz-intro">
                        Answer both questions and choose “Find my coffee” to see your
                        recommendations with aroma, aftertaste, body, sweetness, and
                        acidity ratings.
                    </p>
                    <Separator className="mx-auto mt-5 max-w-48" />
                </ScrollReveal>

                <form className="coffee-quiz-form" onSubmit={handleSubmit}>
                    <fieldset className="coffee-quiz-fieldset">
                        <legend>What kind of coffee flavors do you like?</legend>
                        <div className="coffee-quiz-flavor-options">
                            {flavorOptions.map((option) => (
                                <label
                                    className={`coffee-quiz-choice ${
                                        selectedFlavor === option.value ? "is-selected" : ""
                                    }`}
                                    key={option.value}
                                >
                                    <input
                                        className="coffee-quiz-input"
                                        type="radio"
                                        name="flavor"
                                        value={option.value}
                                        checked={selectedFlavor === option.value}
                                        onChange={() => {
                                            setSelectedFlavor(option.value);
                                            setSubmitted(false);
                                        }}
                                    />
                                    <span className="coffee-quiz-choice-content">
                                        <strong>{option.label}</strong>
                                        <span>{option.description}</span>
                                    </span>
                                </label>
                            ))}
                        </div>
                    </fieldset>

                    <fieldset className="coffee-quiz-fieldset">
                        <legend>How much acidity do you enjoy?</legend>
                        <p className="coffee-quiz-hint">
                            Acidity here means a coffee’s perceived brightness, not its pH.
                        </p>
                        <div className="coffee-quiz-acidity-options">
                            {acidityOptions.map((option) => (
                                <label
                                    className={`coffee-quiz-choice ${
                                        selectedAcidity === option.value ? "is-selected" : ""
                                    }`}
                                    key={option.value}
                                >
                                    <input
                                        className="coffee-quiz-input"
                                        type="radio"
                                        name="acidity"
                                        value={option.value}
                                        checked={selectedAcidity === option.value}
                                        onChange={() => {
                                            setSelectedAcidity(option.value);
                                            setSubmitted(false);
                                        }}
                                    />
                                    <span className="coffee-quiz-choice-content">
                                        <strong>{option.label}</strong>
                                        <span>{option.description}</span>
                                    </span>
                                </label>
                            ))}
                        </div>
                    </fieldset>

                    <div className="coffee-quiz-submit">
                        <Button
                            type="submit"
                            variant="accent"
                            size="md"
                            disabled={!selectedFlavor || selectedAcidity === null}
                        >
                            Find my coffee
                        </Button>
                    </div>
                </form>

                {submitted && (
                    <div className="coffee-quiz-results" aria-live="polite">
                        <div className="coffee-quiz-results-heading">
                            <Badge variant="accent">Picked for your palate</Badge>
                            <h3>Your flavor matches</h3>
                            <p>
                                Compare each coffee’s aroma, aftertaste, body, sweetness,
                                acidity, and tasting notes to find your next favorite.
                            </p>
                        </div>

                        {recommendations.length > 0 ? (
                            <div className="coffee-quiz-results-grid">
                                {recommendations.map((product, index) => (
                                    <article
                                        className="coffee-quiz-result-card"
                                        key={product.id ?? product.name}
                                    >
                                        <div className="coffee-quiz-result-image">
                                            <img
                                                src={product.image}
                                                alt={`${product.name} coffee bag`}
                                                loading="lazy"
                                            />
                                            <span className="coffee-quiz-rank">
                                                {index === 0 ? "Best match" : `Match ${index + 1}`}
                                            </span>
                                        </div>
                                        <div className="coffee-quiz-result-info">
                                            <div className="coffee-quiz-product-heading">
                                                <div>
                                                    <h4>{product.name}</h4>
                                                    <p>
                                                        {product.origin} · {product.roast} roast
                                                    </p>
                                                </div>
                                                <strong>${product.price.toFixed(2)}</strong>
                                            </div>

                                            <p className="coffee-quiz-notes">{product.notes}</p>

                                            <div
                                                className="coffee-quiz-flavor-tags"
                                                aria-label="Flavor profiles"
                                            >
                                                {product.flavorProfiles.map((profile) => (
                                                    <span key={profile}>
                                                        {flavorOptions.find(
                                                            (option) => option.value === profile,
                                                        )?.label ?? profile}
                                                    </span>
                                                ))}
                                            </div>

                                            <div className="coffee-quiz-metrics">
                                                {tastingMetrics.map((metric) => (
                                                    <div
                                                        className="coffee-quiz-metric"
                                                        key={metric.key}
                                                    >
                                                        <div className="coffee-quiz-metric-heading">
                                                            <span>{metric.label}</span>
                                                            <strong>
                                                                {getMetricLabel(product[metric.key])}
                                                            </strong>
                                                        </div>
                                                        <div
                                                            className="coffee-quiz-metric-meter"
                                                            role="img"
                                                            aria-label={`${metric.label}: ${product[metric.key]} out of 5`}
                                                        >
                                                            {[1, 2, 3, 4, 5].map((level) => (
                                                                <span
                                                                    className={
                                                                        level <= product[metric.key]
                                                                            ? "is-active"
                                                                            : ""
                                                                    }
                                                                    key={level}
                                                                />
                                                            ))}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            <Button
                                                variant="primary"
                                                size="sm"
                                                className="coffee-quiz-add"
                                                onClick={() => addToCart(product)}
                                            >
                                                Add to Cart
                                            </Button>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <p className="coffee-quiz-empty">
                                We couldn’t find a match just yet. Please check back soon.
                            </p>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}
