import React, { useState, useEffect, useMemo } from 'react';
import { doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '@services/firebase/firebase.service';
import { firestoreService } from '@services/firebase/firestore.service';
import { NotificationPopup, type NotificationType } from '@components/common/NotificationPopup';
import {
  Users,
  UserPlus,
  Search,
  Shield,
  MoreVertical,
  Trash2,
  RefreshCw,
  Pencil,
  Info,
  BarChart2,
  Video,
  Activity,
  Plus,
  Download,
  Settings2,
  Filter,
  X,
  ArrowUp,
  ArrowDown,
  Check,
  Eye,
  EyeOff,
  ArrowUpAZ,
  ArrowDownZA
} from 'lucide-react';

interface RegistrationData {
  id: string;
  registrationId?: string;
  companyName?: string;
  'company-name'?: string;
  fullName?: string;
  'full-name'?: string;
  email?: string;
  status?: string;
  submittedAt?: any;
  createdAt?: any;
  [key: string]: any;
}

const Registrations: React.FC = () => {
  // Remote database listings state
  const [registrations, setRegistrations] = useState<RegistrationData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Standalone search input state mapped exactly to the embedded internal bar
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Selected document context tracker triggering comprehensive JSON schema properties overlay dialog
  const [selectedRecordPayload, setSelectedRecordPayload] = useState<RegistrationData | null>(null);

  // Interactive Header Resizing, Filtering, and Sorting Tracker States
  const [columnWidths, setColumnWidths] = useState<{ [key: string]: number }>({});
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);
  const [columnFilters, setColumnFilters] = useState<{ [key: string]: string }>({});
  const [activeMenuColumn, setActiveMenuColumn] = useState<string | null>(null);
  const [resizingCol, setResizingCol] = useState<{ key: string; startX: number; startWidth: number } | null>(null);
  const [hiddenColumns, setHiddenColumns] = useState<{ [key: string]: boolean }>({});
  const [isColumnSelectorOpen, setIsColumnSelectorOpen] = useState<boolean>(false);

  // Global mouse handlers supporting ultra-smooth header border dragging
  useEffect(() => {
    if (!resizingCol) return;
    const handleMouseMove = (e: MouseEvent) => {
      const delta = e.clientX - resizingCol.startX;
      const newWidth = Math.max(100, resizingCol.startWidth + delta);
      setColumnWidths(prev => ({ ...prev, [resizingCol.key]: newWidth }));
    };
    const handleMouseUp = () => {
      setResizingCol(null);
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [resizingCol]);



  // Global notifications popup tracker
  const [notification, setNotification] = useState<{
    isOpen: boolean;
    message: string;
    type: NotificationType;
    title?: string;
  }>({
    isOpen: false,
    message: '',
    type: 'info',
  });

  // Fetch documents from cloud collections
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const data = await firestoreService.getRegistrations();
      setRegistrations(data);
    } catch (error) {
      console.error('Fetch error:', error);
      showNotification('Unable to sync live registration members stream.', 'danger', 'Sync Error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const showNotification = (message: string, type: NotificationType, title?: string) => {
    setNotification({ isOpen: true, message, type, title });
  };

  // Entity extractors handling fallback parameter strings safely
  const getCompanyName = (item: RegistrationData) => {
    const raw = item.company_naem || item.company_name || item.companyName || item['company-name'] || item.organization || item.company;
    if (!raw) return '—';
    // Format capitalize words nicely
    return raw.split(' ').map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  };

  const getFullName = (item: RegistrationData) => {
    const nameStr = item.fullName || item['full-name'] || item.name;
    if (nameStr) return nameStr;
    const comp = getCompanyName(item);
    return comp !== '—' ? comp : '—';
  };

  // Produces literal target format or cleanly returns '—' for omitted timestamps
  const parseJoinedDate = (timestamp: any) => {
    if (!timestamp) return '—';
    try {
      // Support string parsing if timestamp is saved as raw text
      if (typeof timestamp === 'string') {
        if (!timestamp.trim()) return '—';
        const parsed = new Date(timestamp.replace('at ', ''));
        if (!isNaN(parsed.getTime())) {
          return parsed.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
        }
        // Fallback cleanup if exact format matches "May 12, 2026..."
        const parts = timestamp.split(' ');
        if (parts.length >= 3) {
          return `${parts[1].replace(',', '')} ${parts[0]} ${parts[2]}`;
        }
        return timestamp.substring(0, 12);
      }
      const d = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
      if (isNaN(d.getTime())) return '—';
      return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch {
      return '—';
    }
  };

  // Filter output by live queries seamlessly combined with specific column filters and custom sorting parameters
  const filteredList = useMemo(() => {
    let result = registrations;

    // Apply global text string filters
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim();
      result = result.filter(item => {
        const c = getCompanyName(item).toLowerCase();
        const n = getFullName(item).toLowerCase();
        const e = (item.email || '').toLowerCase();
        const st = (item.status || '').toLowerCase();
        const rId = (item.registrationId || item.id || '').toLowerCase();
        const bt = (item.business_type || '').toLowerCase();
        return c.includes(q) || n.includes(q) || e.includes(q) || st.includes(q) || rId.includes(q) || bt.includes(q);
      });
    }

    // Apply targeted column filter strings mapped from column actions dropdown menus
    Object.entries(columnFilters).forEach(([colKey, filterVal]) => {
      if (!filterVal.trim()) return;
      const targetQuery = filterVal.toLowerCase().trim();
      result = result.filter(item => {
        const cellStr = String(item[colKey] ?? '').toLowerCase();
        return cellStr.includes(targetQuery);
      });
    });

    // Apply ascending/descending directional sorting array ordering
    if (sortConfig) {
      result = [...result].sort((a, b) => {
        const valA = a[sortConfig.key];
        const valB = b[sortConfig.key];
        const strA = String(valA ?? '').toLowerCase();
        const strB = String(valB ?? '').toLowerCase();

        const numA = Number(strA);
        const numB = Number(strB);
        if (!isNaN(numA) && !isNaN(numB)) {
          return sortConfig.direction === 'asc' ? numA - numB : numB - numA;
        }

        return sortConfig.direction === 'asc' ? strA.localeCompare(strB) : strB.localeCompare(strA);
      });
    }

    return result;
  }, [registrations, searchTerm, columnFilters, sortConfig]);

  // Dynamically extract schema keys from all loaded Firestore documents to render true collection attributes
  const dynamicSchemaKeys = useMemo(() => {
    const keysSet = new Set<string>();
    registrations.forEach(item => {
      Object.keys(item).forEach(k => {
        // Omit id and complex internal React or fallback states
        if (k !== 'id' && typeof item[k] !== 'function') {
          keysSet.add(k);
        }
      });
    });
    const allKeys = Array.from(keysSet);
    
    // Sort array to prioritize recognizable columns first for clean user presentation
    const priorityOrder = ['company_naem', 'company_name', 'companyName', 'fullName', 'email', 'status', 'business_type', 'organizationRole', 'employees'];
    return allKeys.sort((a, b) => {
      const indexA = priorityOrder.indexOf(a);
      const indexB = priorityOrder.indexOf(b);
      if (indexA !== -1 && indexB !== -1) return indexA - indexB;
      if (indexA !== -1) return -1;
      if (indexB !== -1) return 1;
      return a.localeCompare(b);
    });
  }, [registrations]);

  // Derive active viewable keys array excluding hidden items toggled by top action sliders
  const visibleSchemaKeys = useMemo(() => {
    return dynamicSchemaKeys.filter(k => !hiddenColumns[k]);
  }, [dynamicSchemaKeys, hiddenColumns]);

  // Operations sync triggers
  const handleUpdateStatus = async (id: string, nextStatus: string) => {
    try {
      await updateDoc(doc(db, 'registrations', id), { status: nextStatus });
      setRegistrations(prev => prev.map(item => item.id === id ? { ...item, status: nextStatus } : item));
      showNotification(`Member permission state configured to ${nextStatus.toUpperCase()}`, 'success');
    } catch (error) {
      console.error('Status modification failure:', error);
      showNotification('Failed to process authorization level update.', 'danger');
    }
  };

  const handleDeleteRecord = async (id: string) => {
    if (!window.confirm('Confirm irreversible permanent removal of this team member record?')) return;
    try {
      await deleteDoc(doc(db, 'registrations', id));
      setRegistrations(prev => prev.filter(item => item.id !== id));
      showNotification('Member successfully unregistered from active properties.', 'success');
    } catch (error) {
      console.error('Deletion failure:', error);
      showNotification('Failed to clear registration team record.', 'danger');
    }
  };

  // Soft premium custom pills matching the exact Target screenshot status tags dynamically
  const renderTeamStatusPill = (statusStr?: string) => {
    const raw = statusStr || 'Pending';
    const s = raw.toLowerCase().trim();
    const displayStr = raw.charAt(0).toUpperCase() + raw.slice(1);

    if (s === 'active' || s === 'approved' || s === 'completed') {
      return (
        <span style={{
          display: 'inline-block',
          padding: '2px 10px',
          backgroundColor: '#dcfce7',
          color: '#15803d',
          borderRadius: '100px',
          fontSize: '0.75rem',
          fontWeight: '700',
          lineHeight: '1.4'
        }}>
          {displayStr}
        </span>
      );
    }
    if (s === 'away' || s === 'pending' || s === 'suspended' || s === 'upcoming') {
      return (
        <span style={{
          display: 'inline-block',
          padding: '2px 10px',
          backgroundColor: '#fef3c7',
          color: '#b45309',
          borderRadius: '100px',
          fontSize: '0.75rem',
          fontWeight: '700',
          lineHeight: '1.4'
        }}>
          {displayStr}
        </span>
      );
    }
    return (
      <span style={{
        display: 'inline-block',
        padding: '2px 10px',
        backgroundColor: '#fee2e2',
        color: '#b91c1c',
        borderRadius: '100px',
        fontSize: '0.75rem',
        fontWeight: '700',
        lineHeight: '1.4'
      }}>
        {displayStr}
      </span>
    );
  };

  return (
    <div 
      onClick={() => {
        setActiveMenuColumn(null);
        setIsColumnSelectorOpen(false);
      }}
      style={{
      backgroundColor: '#f8fafc',
      fontFamily: "'Inter', sans-serif",
      boxSizing: 'border-box',
      animation: 'fadeIn 0.3s ease'
    }}>
      <NotificationPopup
        isOpen={notification.isOpen}
        message={notification.message}
        type={notification.type}
        title={notification.title}
        onClose={() => setNotification(prev => ({ ...prev, isOpen: false }))}
      />

      {/* Unboxed Floating Header matching literal Target Screenshot exactly */}
      <div style={{
        maxWidth: '100vw',
        margin: '0 auto 24px auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
        padding: '0 4px'
      }}>
        {/* Left Side: Title coupled exactly with outline Info token */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <h1 style={{
            fontSize: '1.25rem',
            fontWeight: '800',
            color: '#0f172a',
            margin: '0',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            letterSpacing: '-0.02em'
          }}>
            Zoom Attendance Inventory
          </h1>
          <Info size={15} style={{ color: '#94a3b8', cursor: 'pointer' }} onClick={() => showNotification('Viewing synchronized inventories mapping active session logs.', 'info')} />
        </div>

        {/* Right Side: Exact 5-section multi-action control array */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {/* 1. Integrated Switcher Pill */}
          <div style={{
            backgroundColor: '#f1f5f9',
            borderRadius: '100px',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            gap: '2px'
          }}>
            <button
              onClick={() => showNotification('Analytics matrix metrics loaded.', 'info')}
              style={{ background: 'none', border: 'none', padding: '6px 12px', color: '#64748b', cursor: 'pointer', borderRadius: '100px' }}
              title="Charts view"
            >
              <BarChart2 size={16} />
            </button>
            <button
              style={{
                backgroundColor: '#749322',
                border: 'none',
                padding: '6px 16px',
                borderRadius: '100px',
                color: '#ffffff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                boxShadow: '0 2px 4px rgba(116, 147, 34, 0.2)'
              }}
              title="Active Inventory Stream"
            >
              <Video size={16} />
            </button>
            <button
              onClick={() => showNotification('Live status pulse activated.', 'info')}
              style={{ background: 'none', border: 'none', padding: '6px 12px', color: '#64748b', cursor: 'pointer', borderRadius: '100px' }}
              title="Activity logs"
            >
              <Activity size={16} />
            </button>
          </div>

          {/* 2. Solid Green Rounded Plus Button */}
          <button
            onClick={() => showNotification('Add entry prompt triggered.', 'info')}
            style={{
              backgroundColor: '#749322',
              color: '#ffffff',
              borderRadius: '8px',
              padding: '8px 12px',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 4px rgba(116, 147, 34, 0.15)',
              transition: 'background-color 0.2s ease'
            }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = '#5d751b'}
            onMouseOut={e => e.currentTarget.style.backgroundColor = '#749322'}
            title="Create Record"
          >
            <Plus size={18} strokeWidth={2.5} />
          </button>

          {/* 3. Outline Blue Download Button */}
          <button
            onClick={() => showNotification('Exporting inventory payload sheets.', 'info')}
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #bfdbfe',
              borderRadius: '8px',
              padding: '8px 12px',
              color: '#3b82f6',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s ease'
            }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = '#eff6ff'}
            onMouseOut={e => e.currentTarget.style.backgroundColor = '#ffffff'}
            title="Download records"
          >
            <Download size={16} />
          </button>

          {/* 4. Column Visibility Toggle Selector Popover Container */}
          <div style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsColumnSelectorOpen(prev => !prev);
                setActiveMenuColumn(null);
              }}
              style={{
                backgroundColor: isColumnSelectorOpen ? '#f4f7f0' : '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                padding: '8px 12px',
                color: isColumnSelectorOpen ? '#4d7c2b' : '#64748b',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease',
                outline: 'none'
              }}
              onMouseOver={e => e.currentTarget.style.backgroundColor = isColumnSelectorOpen ? '#f4f7f0' : '#f8fafc'}
              onMouseOut={e => e.currentTarget.style.backgroundColor = isColumnSelectorOpen ? '#f4f7f0' : '#ffffff'}
              title="Toggle visible columns"
            >
              <Settings2 size={16} />
            </button>

            {isColumnSelectorOpen && (
              <div
                onClick={(e) => e.stopPropagation()}
                style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: '8px',
                  backgroundColor: '#ffffff',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 12px 28px rgba(0, 0, 0, 0.12), 0 2px 4px rgba(0, 0, 0, 0.05)',
                  padding: '8px',
                  zIndex: 999,
                  minWidth: '200px',
                  maxHeight: '340px',
                  overflowY: 'auto',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px'
                }}
              >
                <div style={{ padding: '6px 12px', fontSize: '0.7rem', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Column Matrix
                </div>
                {dynamicSchemaKeys.map(colKey => {
                  const isVisible = !hiddenColumns[colKey];
                  return (
                    <button
                      key={colKey}
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setHiddenColumns(prev => ({ ...prev, [colKey]: isVisible }));
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: '8px 12px',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        cursor: 'pointer',
                        textAlign: 'left',
                        fontSize: '0.85rem',
                        color: isVisible ? '#0f172a' : '#94a3b8',
                        fontWeight: isVisible ? '600' : '400',
                        width: '100%'
                      }}
                      onMouseOver={e => e.currentTarget.style.backgroundColor = '#f8fafc'}
                      onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <span style={{ width: '16px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: isVisible ? '#4d7c2b' : '#94a3b8' }}>
                        {isVisible ? <Eye size={14} strokeWidth={2.2} /> : <EyeOff size={14} strokeWidth={2.2} />}
                      </span>
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {colKey.replace(/_/g, ' ')}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 5. Outline Filter Funnel Button */}
          <button
            onClick={() => showNotification('Advanced registry filter options triggered.', 'info')}
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              padding: '8px 12px',
              color: '#cbd5e1',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s ease'
            }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = '#f8fafc'}
            onMouseOut={e => e.currentTarget.style.backgroundColor = '#ffffff'}
            title="Advanced filters"
          >
            <Filter size={16} />
          </button>
        </div>
      </div>

      {/* Standalone Table Card Grid Container */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.03)',
        overflow: 'hidden',
        maxWidth: '100vw',
        margin: '0 auto',
        padding: '0px 5px',
      }}>
        {/* Master Data Grid Engine */}
        <div style={{ overflowX: 'auto', overflowY: 'auto', minHeight: '70vh', maxHeight: '75vh' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: '#fdfdfd', borderBottom: '1px solid #e2e8f0' }}>
                {visibleSchemaKeys.map(keyName => {
                  const currentWidth = columnWidths[keyName] || 200;
                  const isSorted = sortConfig?.key === keyName;
                  const isFiltered = !!(columnFilters[keyName] && columnFilters[keyName].trim());
                  const isMenuActive = activeMenuColumn === keyName;

                  return (
                    <th 
                      key={keyName} 
                      style={{ 
                        padding: '14px 32px 14px 16px', 
                        fontSize: '0.75rem', 
                        fontWeight: '800', 
                        color: '#4d7c2b', 
                        textTransform: 'uppercase', 
                        letterSpacing: '0.05em',
                        position: 'sticky',
                        top: 0,
                        zIndex: 10,
                        width: `${currentWidth}px`,
                        minWidth: `${currentWidth}px`,
                        maxWidth: `${currentWidth}px`,
                        userSelect: 'none',
                        verticalAlign: 'middle',
                        backgroundColor: isFiltered || isSorted ? '#f4f7f0' : '#fdfdfd'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', overflow: 'hidden' }}>
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={keyName}>
                          {keyName.replace(/_/g, ' ')}
                        </span>

                        {/* Active Indicators */}
                        {isSorted && (
                          <span style={{ color: '#4d7c2b', display: 'inline-flex', alignItems: 'center' }}>
                            {sortConfig.direction === 'asc' ? <ArrowUp size={12} strokeWidth={3} /> : <ArrowDown size={12} strokeWidth={3} />}
                          </span>
                        )}
                        {isFiltered && (
                          <span style={{ 
                            width: '6px', 
                            height: '6px', 
                            borderRadius: '50%', 
                            backgroundColor: '#4d7c2b',
                            display: 'inline-block'
                          }} title="Active text filter applied" />
                        )}
                      </div>

                      {/* Right-aligned Ellipsis Action Trigger button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMenuColumn(isMenuActive ? null : keyName);
                        }}
                        style={{
                          position: 'absolute',
                          right: '8px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          background: isMenuActive ? '#e2e8f0' : 'none',
                          border: 'none',
                          padding: '2px',
                          cursor: 'pointer',
                          color: '#4d7c2b',
                          borderRadius: '4px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          outline: 'none',
                          zIndex: 2
                        }}
                        title="Column setup menu"
                      >
                        <MoreVertical size={14} strokeWidth={2.5} />
                      </button>

                      {/* Right Edge Resizer Strip */}
                      <div
                        onMouseDown={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          setResizingCol({
                            key: keyName,
                            startX: e.clientX,
                            startWidth: currentWidth
                          });
                        }}
                        style={{
                          position: 'absolute',
                          right: 0,
                          top: 0,
                          bottom: 0,
                          width: '3px',
                          cursor: 'col-resize',
                          backgroundColor: resizingCol?.key === keyName ? '#4d7c2b' : '#f0f0f7ff',
                          zIndex: 3,
                          transition: 'background-color 0.15s ease'
                        }}
                        onMouseOver={e => e.currentTarget.style.backgroundColor = '#4d7c2b'}
                        onMouseOut={e => {
                          if (resizingCol?.key !== keyName) {
                            e.currentTarget.style.backgroundColor = 'rgba(226, 232, 240, 0.6)';
                          }
                        }}
                      />

                      {/* Inline Dropdown Context Menu Popover */}
                      {isMenuActive && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          style={{
                            position: 'absolute',
                            top: '100%',
                            left: '12px',
                            backgroundColor: '#ffffff',
                            borderRadius: '12px',
                            border: '1px solid #e2e8f0',
                            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.15), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
                            padding: '12px',
                            zIndex: 100,
                            minWidth: '200px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px',
                            textTransform: 'none',
                            letterSpacing: 'normal',
                            fontWeight: 'normal',
                            color: '#334155'
                          }}
                        >
                          <div style={{ fontSize: '0.65rem', fontWeight: '700', color: '#557053', textTransform: 'uppercase', letterSpacing: '0.05em', padding: '0 4px' }}>
                            SORTING
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setSortConfig({ key: keyName, direction: 'asc' });
                                setActiveMenuColumn(null);
                              }}
                              style={{
                                background: sortConfig?.key === keyName && sortConfig.direction === 'asc' ? '#f4f7f0' : 'none',
                                border: 'none',
                                padding: '8px 10px',
                                borderRadius: '8px',
                                textAlign: 'left',
                                fontSize: '0.85rem',
                                color: sortConfig?.key === keyName && sortConfig.direction === 'asc' ? '#4d7c2b' : '#1e293b',
                                fontWeight: sortConfig?.key === keyName && sortConfig.direction === 'asc' ? '600' : '400',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px'
                              }}
                              onMouseOver={e => e.currentTarget.style.backgroundColor = '#f8fafc'}
                              onMouseOut={e => e.currentTarget.style.backgroundColor = sortConfig?.key === keyName && sortConfig.direction === 'asc' ? '#f4f7f0' : 'transparent'}
                            >
                              <ArrowUpAZ size={16} strokeWidth={2} color={sortConfig?.key === keyName && sortConfig.direction === 'asc' ? '#4d7c2b' : '#334155'} />
                              <span>Sort A to Z</span>
                            </button>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setSortConfig({ key: keyName, direction: 'desc' });
                                setActiveMenuColumn(null);
                              }}
                              style={{
                                background: sortConfig?.key === keyName && sortConfig.direction === 'desc' ? '#f4f7f0' : 'none',
                                border: 'none',
                                padding: '8px 10px',
                                borderRadius: '8px',
                                textAlign: 'left',
                                fontSize: '0.85rem',
                                color: sortConfig?.key === keyName && sortConfig.direction === 'desc' ? '#4d7c2b' : '#1e293b',
                                fontWeight: sortConfig?.key === keyName && sortConfig.direction === 'desc' ? '600' : '400',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px'
                              }}
                              onMouseOver={e => e.currentTarget.style.backgroundColor = '#f8fafc'}
                              onMouseOut={e => e.currentTarget.style.backgroundColor = sortConfig?.key === keyName && sortConfig.direction === 'desc' ? '#f4f7f0' : 'transparent'}
                            >
                              <ArrowDownZA size={16} strokeWidth={2} color={sortConfig?.key === keyName && sortConfig.direction === 'desc' ? '#4d7c2b' : '#334155'} />
                              <span>Sort Z to A</span>
                            </button>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                if (isSorted) {
                                  setSortConfig(null);
                                  setActiveMenuColumn(null);
                                }
                              }}
                              style={{
                                background: 'none',
                                border: 'none',
                                padding: '8px 10px',
                                borderRadius: '8px',
                                textAlign: 'left',
                                fontSize: '0.85rem',
                                color: isSorted ? '#ef4444' : '#cbd5e1',
                                fontWeight: '400',
                                cursor: isSorted ? 'pointer' : 'default',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px'
                              }}
                              onMouseOver={e => {
                                if (isSorted) e.currentTarget.style.backgroundColor = '#fef2f2';
                              }}
                              onMouseOut={e => {
                                e.currentTarget.style.backgroundColor = 'transparent';
                              }}
                            >
                              <X size={16} strokeWidth={2} color={isSorted ? '#ef4444' : '#cbd5e1'} />
                              <span>Clear Sort</span>
                            </button>
                          </div>

                          <div style={{ borderTop: '1px solid #f1f5f9', margin: '4px 0' }} />

                          <div style={{ fontSize: '0.65rem', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', padding: '0 4px' }}>
                            FILTERING
                          </div>
                          <div>
                            <div style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '8px',
                              backgroundColor: '#fbfcfb',
                              border: '1px solid #e2e8f0',
                              borderRadius: '20px',
                              padding: '6px 12px',
                              boxSizing: 'border-box',
                              width: '100%'
                            }}>
                              <Search size={14} color="#94a3b8" />
                              <input
                                type="text"
                                autoFocus
                                placeholder="Search..."
                                value={columnFilters[keyName] || ''}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setColumnFilters(prev => ({ ...prev, [keyName]: val }));
                                }}
                                style={{
                                  width: '100%',
                                  background: 'none',
                                  border: 'none',
                                  fontSize: '0.85rem',
                                  color: '#1e293b',
                                  outline: 'none'
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </th>
                  );
                })}

                <th style={{ padding: '14px 28px', fontSize: '0.75rem', fontWeight: '800', color: '#4d7c2b', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: 'right', width: '100px', minWidth: '100px', position: 'sticky', right: 0, top: 0, zIndex: 20, backgroundColor: '#fdfdfd', borderLeft: '1px solid #e2e8f0' }}>
                  Actions
                </th>
              </tr>
            </thead>

            <tbody style={{ divideYear: '1px solid #f1f5f9' }}>
              {isLoading ? (
                /* Dynamic load states */
                Array.from({ length: 3 }).map((_, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    {visibleSchemaKeys.map((k) => {
                      const currentWidth = columnWidths[k] || 200;
                      return (
                        <td key={k} style={{ padding: '16px 20px', width: `${currentWidth}px`, minWidth: `${currentWidth}px`, maxWidth: `${currentWidth}px` }}>
                          <div style={{ height: '14px', width: '70%', backgroundColor: '#f1f5f9', borderRadius: '4px' }}></div>
                        </td>
                      );
                    })}
                    <td style={{ padding: '16px 28px', textAlign: 'right', width: '100px', minWidth: '100px', position: 'sticky', right: 0, zIndex: 5, backgroundColor: '#ffffff', borderLeft: '1px solid #f1f5f9' }}>
                      <div style={{ height: '16px', width: '16px', backgroundColor: '#f1f5f9', borderRadius: '4px', display: 'inline-block' }}></div>
                    </td>
                  </tr>
                ))
              ) : filteredList.length === 0 ? (
                /* Empty results view */
                <tr>
                  <td colSpan={visibleSchemaKeys.length + 1} style={{ padding: '48px 28px', textAlign: 'center', color: '#94a3b8', fontSize: '0.85rem' }}>
                    No matching team members mapped to active search strings.
                  </td>
                </tr>
              ) : (
                /* Core rendering block dynamically mapping genuine schema keys exactly */
                filteredList.map((item) => {
                  return (
                    <React.Fragment key={item.id}>
                      <tr style={{ borderBottom: '1px solid #f1f5f9', backgroundColor: '#ffffff' }}>
                        {visibleSchemaKeys.map(keyName => {
                          const val = item[keyName];
                          let renderStr = String(val ?? '—');
                          if (typeof val === 'object' && val !== null) {
                            try {
                              if (val.toDate) {
                                renderStr = val.toDate().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
                              } else {
                                renderStr = JSON.stringify(val);
                              }
                            } catch {
                              renderStr = '[Payload]';
                            }
                          } else if (renderStr === '') {
                            renderStr = '—';
                          }

                          const currentWidth = columnWidths[keyName] || 200;
                          const isPrimaryIdentity = ['company_naem', 'company_name', 'companyname', 'fullname', 'name'].includes(keyName.toLowerCase());

                          if (isPrimaryIdentity) {
                            const initial = renderStr !== '—' ? renderStr.charAt(0).toUpperCase() : 'U';
                            return (
                              <td 
                                key={keyName} 
                                style={{ 
                                  padding: '16px 20px', 
                                  verticalAlign: 'middle',
                                  width: `${currentWidth}px`,
                                  minWidth: `${currentWidth}px`,
                                  maxWidth: `${currentWidth}px`,
                                  boxSizing: 'border-box'
                                }}
                              >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                  <div style={{
                                    width: '30px',
                                    height: '30px',
                                    borderRadius: '50%',
                                    backgroundColor: '#e2e8f0',
                                    color: '#334155',
                                    fontWeight: '700',
                                    fontSize: '0.75rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0
                                  }}>
                                    {initial}
                                  </div>
                                  <span style={{ fontWeight: '600', color: '#0f172a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%' }}>
                                    {renderStr}
                                  </span>
                                </div>
                              </td>
                            );
                          }

                          const isStatus = keyName.toLowerCase().includes('status');

                          return (
                            <td 
                              key={keyName} 
                              style={{ 
                                padding: '16px 20px', 
                                verticalAlign: 'middle', 
                                fontSize: '0.85rem', 
                                color: '#334155', 
                                width: `${currentWidth}px`,
                                minWidth: `${currentWidth}px`,
                                maxWidth: `${currentWidth}px`,
                                boxSizing: 'border-box',
                                overflow: 'hidden', 
                                textOverflow: 'ellipsis', 
                                whiteSpace: 'nowrap' 
                              }}
                            >
                              {isStatus ? renderTeamStatusPill(String(val || '—')) : renderStr}
                            </td>
                          );
                        })}

                        {/* ACTIONS Column formatted explicitly mapping standalone MoreVertical icon triggers */}
                        <td style={{ padding: '16px 28px', verticalAlign: 'middle', textAlign: 'right', width: '100px', minWidth: '100px', position: 'sticky', right: 0, zIndex: 5, backgroundColor: '#ffffff', borderLeft: '1px solid #f1f5f9' }}>
                          <button
                            onClick={() => setSelectedRecordPayload(item)}
                            style={{
                              background: 'none',
                              border: 'none',
                              padding: '4px',
                              cursor: 'pointer',
                              color: '#94a3b8',
                              borderRadius: '6px',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              outline: 'none'
                            }}
                            onMouseOver={e => e.currentTarget.style.backgroundColor = '#f1f5f9'}
                            onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}
                            title="Manage configuration parameters"
                          >
                            <MoreVertical size={16} strokeWidth={2.2} />
                          </button>
                        </td>
                      </tr>
                    </React.Fragment>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Real-time Document Status Footer Bar */}
        <div style={{
          padding: '16px 24px',
          backgroundColor: '#fcfcfd',
          borderTop: '1px solid #e2e8f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
          fontSize: '0.85rem',
          color: '#64748b'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: '600', color: '#0f172a' }}>
              Total Records: <span style={{ color: '#4d7c2b' }}>{registrations.length}</span>
            </span>
            
            {filteredList.length !== registrations.length && (
              <span style={{ backgroundColor: '#f4f7f0', color: '#4d7c2b', padding: '2px 8px', borderRadius: '6px', fontWeight: '600', fontSize: '0.75rem' }}>
                Filtered: {filteredList.length} items
              </span>
            )}

            <div style={{ height: '14px', width: '1px', backgroundColor: '#cbd5e1' }} />

            {/* Quick Summary Counts extracted dynamically */}
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#15803d' }} />
              <span>Active: {registrations.filter(r => (r.status || '').toLowerCase() === 'active').length}</span>
            </span>

            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#b45309' }} />
              <span>Pending: {registrations.filter(r => (r.status || '').toLowerCase() === 'pending').length}</span>
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#94a3b8' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#4d7c2b', display: 'inline-block' }} />
            <span>Live Sync Engine Active</span>
          </div>
        </div>
      </div>


      {/* COMPREHENSIVE RECORD PAYLOAD PROPERTIES OVERLAY DIALOG */}
      {selectedRecordPayload && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.4)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          animation: 'fadeIn 0.2s ease-out'
        }} onClick={() => setSelectedRecordPayload(null)}>
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '24px',
            border: '1px solid rgba(226, 232, 240, 0.8)',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
            width: '100%',
            maxWidth: '650px',
            maxHeight: '85vh',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden'
          }} onClick={e => e.stopPropagation()}>
            {/* Header Dialog Strip */}
            <div style={{
              padding: '20px 24px',
              borderBottom: '1px solid #f1f5f9',
              backgroundColor: '#f8fafc',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: '800', color: '#0f172a' }}>
                  Document Serial Properties
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '2px' }}>
                  Complete representation of live stored schema fields
                </div>
              </div>
              <button
                onClick={() => setSelectedRecordPayload(null)}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '100px',
                  padding: '6px',
                  cursor: 'pointer',
                  color: '#64748b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                title="Close overlay window"
              >
                <X size={16} />
              </button>
            </div>

            {/* Scrollable Key-Value Grid Body */}
            <div style={{
              padding: '24px',
              overflowY: 'auto',
              flex: 1
            }}>
              <div style={{
                borderRadius: '12px',
                border: '1px solid #f1f5f9',
                overflow: 'hidden'
              }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.8rem' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                      <th style={{ padding: '10px 16px', fontWeight: '700', color: '#475569', width: '35%' }}>Database Key</th>
                      <th style={{ padding: '10px 16px', fontWeight: '700', color: '#475569' }}>Persisted Value</th>
                    </tr>
                  </thead>
                  <tbody style={{ divideYear: '1px solid #f1f5f9' }}>
                    {Object.entries(selectedRecordPayload)
                      // Exclude functions or circular context
                      .filter(([_, v]) => typeof v !== 'function')
                      .map(([k, val]) => {
                        let renderVal = String(val ?? '—');
                        if (typeof val === 'object' && val !== null) {
                          try {
                            renderVal = JSON.stringify(val);
                          } catch {
                            renderVal = '[Nested Structural Payload]';
                          }
                        }
                        return (
                          <tr key={k} style={{ borderBottom: '1px solid #f1f5f9' }}>
                            <td style={{ padding: '10px 16px', fontFamily: 'monospace', fontWeight: '600', color: '#0f172a', backgroundColor: '#fcfcfd' }}>
                              {k}
                            </td>
                            <td style={{ padding: '10px 16px', color: '#334155', wordBreak: 'break-all' }}>
                              {renderVal}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Actions Footer Strip */}
            <div style={{
              padding: '16px 24px',
              backgroundColor: '#ffffff',
              borderTop: '1px solid #f1f5f9',
              display: 'flex',
              justifyContent: 'flex-end'
            }}>
              <button
                onClick={() => setSelectedRecordPayload(null)}
                style={{
                  backgroundColor: '#749322',
                  color: '#ffffff',
                  padding: '8px 18px',
                  borderRadius: '8px',
                  fontWeight: '700',
                  fontSize: '0.8rem',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Dismiss View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Registrations;
