import { getDictionary } from '@/lib/dictionaries';
import ComplaintForm from './ComplaintForm';
import './complaints.css';

export default async function ComplaintsPage({ params }) {
    const { locale } = await params;
    const dict = getDictionary(locale);

    return (
        <div className="complaints-page container">
            <div className="complaints-header">
                <h1>{dict.complaints.title}</h1>
                <p>{dict.complaints.subtitle}</p>
            </div>
            <ComplaintForm locale={locale} dict={dict} />
        </div>
    );
}