import { FaMicrosoft, FaAmazon, FaGoogle } from "react-icons/fa6";
import { Section } from "@/src/components/layout/Section";
import { Container } from "@/src/components/layout/Container";
import { ScrollReveal } from "@/src/components/common/ScrollReveal";
import Image from "next/image";

export default function Partners() {
    return (
        <Section variant="light-alt" size="sm">
            <Container>
                <ScrollReveal direction="none">
                    <p className="text-center text-label text-[var(--color-text-dark-muted)] mb-8">
                        Official Technology Partners
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-8">
                        <div className="flex items-center gap-3 text-[var(--color-text-dark)]">
                            <FaMicrosoft size={28} className="text-[#0078D4]" />
                            <span className="font-medium">Microsoft</span>
                        </div>
                        <div className="flex items-center gap-3 text-[var(--color-text-dark)]">
                            <FaAmazon size={30} className="text-[#FF9900]" />
                            <span className="font-medium">Amazon</span>
                        </div>
                        <div className="flex items-center gap-3 text-[var(--color-text-dark)]">
                            <FaGoogle size={26} />
                            <span className="font-medium">Google</span>
                        </div>
                        <div className="flex items-center gap-3 text-[var(--color-text-dark)]">
                            <Image
                                src="/lulichat-light.png"
                                alt="Lulichat"
                                width={100}
                                height={100}
                            />
                        </div>
                        <div className="flex items-center gap-3 text-[var(--color-text-dark)]">
                            <Image
                                src="/flowsoft-light.png"
                                alt="Flowsoft"
                                width={100}
                                height={100}
                            />
                        </div>
                    </div>
                    <p className="text-center text-body-sm text-[var(--color-text-dark-muted)] mt-10">
                        More than 200+ companies trust us worldwide
                    </p>
                </ScrollReveal>
            </Container>
        </Section>
    );
}
