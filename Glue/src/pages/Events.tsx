
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Users, DollarSign, Filter } from 'lucide-react';
import { lumi } from '../lib/lumi';
import { useLanguage } from '../contexts/LanguageContext';

const Events: React.FC = () => {
  const { t } = useLanguage();
  const [events, setEvents] = useState<any[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('upcoming');

  const categories = [
    { value: 'all', label: t('events.categories.all') },
    { value: 'workshop', label: t('events.categories.workshop') },
    { value: 'community_meeting', label: t('events.categories.community_meeting') },
    { value: 'fundraiser', label: t('events.categories.fundraiser') },
    { value: 'social', label: t('events.categories.social') },
    { value: 'educational', label: t('events.categories.educational') },
    { value: 'health', label: t('events.categories.health') },
    { value: 'volunteer', label: t('events.categories.volunteer') }
  ];

  const statusOptions = [
    { value: 'upcoming', label: t('events.status.upcoming') },
    { value: 'ongoing', label: t('events.status.ongoing') },
    { value: 'all', label: t('events.status.all') }
  ];

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { list } = await lumi.entities.events.list();
        const sortedEvents = list?.sort((a: any, b: any) => 
          new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime()
        ) || [];
        setEvents(sortedEvents);
        setFilteredEvents(sortedEvents);
      } catch (error) {
        console.error('Error fetching events:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  useEffect(() => {
    let filtered = events;

    if (selectedStatus !== 'all') {
      filtered = filtered.filter((event) => event.status === selectedStatus);
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((event) => event.category === selectedCategory);
    }

    setFilteredEvents(filtered);
  }, [selectedCategory, selectedStatus, events]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      workshop: 'bg-blue-100 text-blue-800',
      community_meeting: 'bg-green-100 text-green-800',
      fundraiser: 'bg-purple-100 text-purple-800',
      social: 'bg-pink-100 text-pink-800',
      educational: 'bg-indigo-100 text-indigo-800',
      health: 'bg-red-100 text-red-800',
      volunteer: 'bg-orange-100 text-orange-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      upcoming: 'bg-green-100 text-green-800',
      ongoing: 'bg-blue-100 text-blue-800',
      completed: 'bg-gray-100 text-gray-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('events.title')}</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('events.subtitle')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <span className="text-sm font-medium text-gray-700">{t('events.filterBy')}</span>
            </div>
            
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                {statusOptions.map((status) => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
              
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        <div className="flex justify-between items-center mb-6">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-gray-600"
          >
            {t('events.showing')} {filteredEvents.length} {t('events.of')} {events.length} {t('events.eventsText')}
          </motion.p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-lg animate-pulse">
                <div className="h-6 bg-gray-200 rounded mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {filteredEvents.map((event, index) => (
              <motion.div
                key={event._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex space-x-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(event.category)}`}>
                      {categories.find(cat => cat.value === event.category)?.label || event.category}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
                      {event.status}
                    </span>
                  </div>
                  {event.featured && (
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
                      Featured
                    </span>
                  )}
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">{event.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{event.description}</p>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-center space-x-3 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(event.eventDate)}</span>
                  </div>
                  
                  <div className="flex items-center space-x-3 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{formatTime(event.eventDate)}</span>
                  </div>
                  
                  {event.location && (
                    <div className="flex items-center space-x-3 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{event.location}</span>
                    </div>
                  )}
                  
                  {event.organizer && (
                    <div className="flex items-center space-x-3 text-sm text-gray-600">
                      <Users className="w-4 h-4" />
                      <span>{t('events.organizedBy')} {event.organizer}</span>
                    </div>
                  )}
                  
                  {event.cost && (
                    <div className="flex items-center space-x-3 text-sm text-gray-600">
                      <DollarSign className="w-4 h-4" />
                      <span>{event.cost}</span>
                    </div>
                  )}
                </div>
                
                {event.capacity && (
                  <div className="border-t border-gray-100 pt-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">{t('events.capacity')}: {event.capacity} {t('events.people')}</span>
                      {event.contact?.email && (
                        <a
                          href={`mailto:${event.contact.email}`}
                          className="text-blue-600 hover:text-blue-800 font-medium"
                        >
                          {t('events.contactOrganizer')}
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}

        {!loading && filteredEvents.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-12"
          >
            <div className="text-gray-400 mb-4">
              <Calendar className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('events.noEvents')}</h3>
            <p className="text-gray-600 mb-6">
              {t('events.noEventsDesc')}
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedStatus('upcoming');
              }}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors"
            >
              {t('events.showAll')}
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Events;
