import {useTranslation} from "react-i18next";
import {Question} from "./home-faq-question-component";
import {useState} from "react";

type FAQItem = {
    question: string;
    answer: {
        text: string;
        list?: string[];
    }[];
};

type TFAQBlockTranslation = {
    h2: string;
    questions: FAQItem[];
};

export function HomeFAQBlock() {
    const {t} = useTranslation("home");
    const FAQBlockTranslation = t("FAQ-block", {
        returnObjects: true,
    }) as TFAQBlockTranslation;

    const h2 = FAQBlockTranslation.h2 || "title";
    const questions = FAQBlockTranslation.questions || [];
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    return (
        <section className='py-10 px-4 lg:py-13 lg:px-20 flex flex-col gap-10'>
            <h2 className='text-2xl font-medium leading-7 lg:leading-13.5 lg:text-4.5xl'>
                {h2}
            </h2>
            <article className='flex gap-4 lg:gap-6 flex-col'>
                {questions.map((question, index) => (
                    <div key={index}>
                        <Question
                            isOpen={openIndex === index}
                            onToggle={() =>
                                setOpenIndex(openIndex === index ? null : index)
                            }
                            question={question}/>
                        {index !== questions.length - 1 && (
                            <hr className='border-soft-gray mt-4 lg:mt-6'/>
                        )}
                    </div>
                    
                ))}
            </article>
        </section>
    );
}
