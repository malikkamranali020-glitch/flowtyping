import { MessageSquare, BookOpen, Mail, Clock } from 'lucide-react';

const recentTickets = [
    {
        id: '12345',
        title: 'Typing test not recording WPM correctly',
        status: 'Resolved. Our team recalibrated the WPM calculation for your browser.',
        time: '2 days ago'
    },
    {
        id: '12344',
        title: 'Question about typing course levels',
        status: 'Closed. We provided full guidance on progressing through all 10 typing levels.',
        time: '1 week ago'
    }
];

const quickAccess = [
    {
        icon: MessageSquare,
        title: 'Contact Support',
        description: 'Reach out to the TypingSpeedCheck team with questions about your WPM test or typing course.',
        color: '#1e40af'
    },
    {
        icon: BookOpen,
        title: 'Typing Tips & Guides',
        description: 'Browse our library of free typing practice guides and WPM improvement articles.',
        color: '#047857'
    }
];

const additionalOptions = [
    {
        icon: Mail,
        title: 'Email Support',
        description: 'Send us an email with your question about our free typing speed test or WPM tracker.',
        color: '#d97706'
    },
    {
        icon: Clock,
        title: 'FAQs',
        description: 'Find instant answers to common questions about typing speed tests, WPM scores, and typing practice.',
        color: '#9333ea'
    }
];

export { additionalOptions, quickAccess, recentTickets }