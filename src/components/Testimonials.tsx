import Image from "next/image";

const testimonials = [
    {
        name: "zehvyn",
        content:
            "Working with Pow was super smooth. He's very professional and did exactly what I asked in a timely manner.",
        avatar: "/testimonials/s5MLo1eOoXsmokIzGQYEWIWyazA.avif",
    },
    {
        name: "pikcal__",
        content:
            "Script works perfectly and is well made. He made it fully configurable as requested. If you're looking for a real scripter who goes above and beyond, Pow is the person you're looking for.",
        avatar: "/testimonials/E14eJPV7HgiPWch3VSdOXcw.webp",
    },
    {
        name: "ceazeh",
        content: "The end result was good, and it improved the player experience.",
        avatar: "/testimonials/rCxghxDeAO7IhZGvQFugw4zDZdM.avif",
    },
    {
        name: "falconteam",
        content:
            "Pow did the 4 things I needed for my game quickly, and they met my expectations. 10/10",
        avatar: "/testimonials/lcwAFp4Rg0YCP4t1Pu5LuwXmXjs.webp",
    },
    {
        name: ".trimetalxsx",
        content:
            "Pow made the whole process super smooth. They got exactly what I was going for without much back and forth, and the system turned out even better than I expected.",
        avatar: "/testimonials/WkEwGHB8ZwwZJD705sMGrhhwEKo.avif",
    },
    {
        name: "warpedchickenbone",
        content: "Pow had my system done in 2 hours. Amazing job, would recommend.",
        avatar: "/testimonials/KrA2CXgB3TYOXjWNAJV7kTkstU.avif",
    },
];

function Review({ review }: { review: (typeof testimonials)[number] }) {
  return (
    <figure>
      <Image src={review.avatar} width={44} height={44} alt="" unoptimized />
      <figcaption>{review.name}</figcaption>
      <blockquote>{review.content}</blockquote>
    </figure>
  );
}

export default function Testimonials() {
  return (
    <section className="split" id="testimonials">
      <h2>Client reviews</h2>
      <div className="reviews">
        {testimonials.slice(0, 3).map(review => <Review key={review.name} review={review} />)}
        <details>
          <summary><span>Read {testimonials.length - 3} more reviews</span><span>Show fewer reviews</span></summary>
          {testimonials.slice(3).map(review => <Review key={review.name} review={review} />)}
        </details>
      </div>
    </section>
  );
}
