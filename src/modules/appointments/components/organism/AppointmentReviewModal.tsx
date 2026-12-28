'use client';

import { useEffect, useRef } from 'react';
import { Building2, CalendarCheck, CalendarDays, Clock, Mail, Phone, User } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { AppointmentSummary } from '../../types/appointment-review.types';
import ReviewButton from '../atoms/ReviewButton';
import SectionTitle from '../atoms/SectionTitle';
import InfoItem from '../molecule/InfoItem';

type Props = {
    open: boolean;
    data: AppointmentSummary;
    pending?: boolean;
    onConfirm: () => void; // will send the appointment
    onEdit: () => void; // go back to the creation form
};

export default function AppointmentReviewModal({ open, data, pending, onConfirm, onEdit }: Props) {
    const t = useTranslations('appointment.review');
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="review-title"
            onCancel={(e) => {
                e.preventDefault();
                onEdit();
            }}
            className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-[870px] overflow-y-auto rounded-lg bg-white text-blue-dark shadow-2xl backdrop:bg-black/40 review-modal"
        >
            <span className="mb-6 mx-auto block h-[6px] rounded-sm w-42" aria-hidden style={{ background: `linear-gradient(to right, var(--gold-gradient-start), var(--gold-gradient-end))` }} />
            <div className='p-4 sm:px-12'>
                <div className="flex flex-col items-center text-center">
                    <CalendarCheck size={42} strokeWidth={1.5} aria-hidden />
                    <h2 id="review-title" className="mt-6 text-lg font-bold">{t('title')}</h2>
                    <p className="mt-3 text-base text-field-text">{t('subtitle')}</p>
                </div>

                <div className="mt-10 flex flex-col gap-8">
                    <section aria-labelledby="details-title">
                        <SectionTitle id="details-title">{t('appointmentDetails')}</SectionTitle>
                        <div className="grid grid-cols-1 rounded-md border border-line sm:grid-cols-2">
                            <InfoItem icon={Building2} label={t('service')} value={data.service} className="border-b sm:border-e" />
                            <InfoItem icon={CalendarDays} label={t('date')} value={data.date} className="border-b sm:row-span-2 sm:border-b-0" />
                            <InfoItem icon={Clock} label={t('time')} value={data.time} className="sm:border-e" />
                        </div>
                    </section>

                    <section aria-labelledby="contact-title">
                        <SectionTitle id="contact-title">{t('contactInfo')}</SectionTitle>
                        <div className="grid grid-cols-1 rounded-md border border-line sm:grid-cols-2">
                            <InfoItem icon={User} label={t('name')} value={data.name} className="border-b sm:border-e" />
                            <InfoItem icon={Phone} label={t('phone')} value={data.phone} className="border-b" />
                            <InfoItem icon={Mail} label={t('email')} value={data.email} className="sm:col-span-2" />
                        </div>
                    </section>
                </div>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <ReviewButton onClick={onConfirm} disabled={pending} className="sm:min-w-64">
                        {pending ? t('confirming') : t('confirm')}
                    </ReviewButton>
                    <ReviewButton variant="outline" onClick={onEdit} disabled={pending} className="sm:min-w-44">
                        {t('edit')}
                    </ReviewButton>
                </div>
            </div>

            <style>{`
        .review-modal {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .review-modal::-webkit-scrollbar {
          display: none;
        }
      `}</style>
        </dialog>
    );
}