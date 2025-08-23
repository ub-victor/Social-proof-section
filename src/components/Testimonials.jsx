import TestimonialCard from "./TestimonialCard";

function Testimonials() {
  return (
    <section className="testimonials">
      <TestimonialCard
        image="/images/image-colton.jpg"
        name="Colton Smith"
        text="We needed the same printed design as the one we had ordered a week prior. Not only did they find the original order, but we also received it in time. Excellent!"
      />
      <TestimonialCard
        image="/images/image-irene.jpg"
        name="Irene Roberts"
        text="Customer service is always excellent and very quick turn around. Completely delighted with the simplicity of the purchase and the speed of delivery."
      />
      <TestimonialCard
        image="/images/image-anne.jpg"
        name="Anne Wallace"
        text="Put an order with this company and can only praise them for the very high standard. Will definitely use them again and recommend them to everyone!"
      />
    </section>
  );
}

export default Testimonials;
