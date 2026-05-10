import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import { serverTimestamp } from 'firebase/firestore';
import { formsService } from '@services/firebase/forms.service';
import type { NormalizedForm } from '@services/firebase/forms.service';
import { useAuth } from '@context/AuthContext';
import { 
  Plus, 
  Trash2, 
  Settings, 
  GripVertical, 
  Type, 
  List, 
  CheckSquare, 
  Calendar, 
  Upload, 
  Save,
  Eye,
  ChevronLeft,
  ChevronRight,
  Monitor,
  Layout,
  PlusSquare,
  X,
  PlusCircle,
  MoveHorizontal,
  Move,
  User,
  Mail,
  MapPin,
  Phone,
  Clock,
  PenTool,
  ShoppingCart,
  Star,
  BarChart3,
  Minus,
  Maximize2,
  FileText,
  AlignLeft,
  Hash,
  ImageIcon,
  MousePointerClick,
  CalendarCheck,
  Circle,
  Clock3,
  RefreshCw,
  Columns,
  SeparatorHorizontal,
  ArrowDownCircle,
  AlignRight,
  AlignCenter,
  ChevronDown,
  Lock,
  CloudUpload,
  Printer,
  RotateCcw,
  Heart,
  Zap,
  Flag,
  Shield,
  Lightbulb,
  Wand2,
  FileCheck,
  ClipboardCheck,
  Layers,
  Database,
  Search,
  Home,
  Bell,
  Camera,
  Check,
  ChevronUp,
  Download,
  Edit,
  ExternalLink,
  Folder,
  HelpCircle,
  Info,
  Link,
  MessageSquare,
  MoreHorizontal,
  Music,
  Paperclip,
  PieChart,
  Play,
  Share,
  Trash,
  Award,
  Briefcase,
  ToggleRight,
  Cloud,
  Coffee,
  Globe,
  Map,
  Smartphone,
  TrendingUp,
  Wallet,
  Sun,
  Moon
} from 'lucide-react';
import * as AllIcons from 'lucide-react';

interface FormField {
  id: string;
  type: string;
  label: string;
  placeholder: string;
  subheader?: string;
  subLabel1?: string;
  subLabel2?: string;
  subLabels?: string[];
  required?: boolean;
  icon?: string;
  showIcon?: boolean;
  iconSize?: number;
  alignment?: 'left' | 'right' | 'top' | 'center';
  size?: 'default' | 'large' | 'small' | 'medium';
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageAlign?: 'left' | 'top' | 'right' | 'center';
  verticalAlign?: 'top' | 'middle' | 'bottom';
  showMiddleName?: boolean;
  showPrefix?: boolean;
  prefixType?: 'textbox' | 'dropdown';
  prefixChoices?: string;
  showSuffix?: boolean;
  placeholders?: string[];
  hoverText?: string;
  readOnly?: boolean;
  shrink?: boolean;
  moveToNewLine?: boolean;
  imageLinkUrl?: string;
  fileTypes?: string;
  minFileSize?: number;
  maxFileSize?: number;
  limitFileCount?: boolean;
  maxFileCount?: number;
  buttonText?: string;
  validateFileSize?: string;
  timeRange?: boolean;
  durationIndicator?: boolean;
  untilText?: string;
  limitTimePeriod?: 'BOTH' | 'AM ONLY' | 'PM ONLY';
  hourLabel?: string;
  minutesLabel?: string;
  prefixLabel?: string;
  suffixLabel?: string;
  middleNameLabel?: string;
  entryLimit?: boolean;
  disallowFree?: boolean;
  confirmationField?: boolean;
  dynamicWidth?: boolean;
  showAddressFields?: string[];
  defaultCountry?: string;
  stateOptionType?: 'textbox' | 'dropdown';
  showCountryCode?: boolean;
  inputMask?: boolean;
  maskValue?: string;
  predefinedCountries?: string;
  phoneDefaultCountry?: string;
  dateSeparator?: '-' | '/' | '.';
  dateFormat?: 'MM-DD-YYYY' | 'DD-MM-YYYY' | 'YYYY-MM-DD';
  defaultDateType?: 'NONE' | 'CURRENT' | 'CUSTOM';
  showCalendarPopup?: boolean;
  liteMode?: boolean;
  validateLiteMode?: boolean;
  showTimeField?: boolean;
  timeFormat?: '24 HOUR' | 'AM/PM';
  defaultTimeType?: 'NONE' | 'CURRENT' | 'CUSTOM';
  validationType?: 'None' | 'Alphabetic' | 'Alphanumeric' | 'Currency' | 'Cyrillic' | 'Email' | 'Numeric' | 'URL';
  defaultValue?: string;
  hideField?: boolean;
  height?: number;
  editorMode?: 'PLAIN TEXT' | 'RICH TEXT' | 'FULL SCREEN';
  options?: string;
  predefinedOptions?: string;
  calculationValues?: boolean;
  multipleSelections?: boolean;
  visibleOptions?: number;
  shuffleOptions?: boolean;
  showOtherOption?: boolean;
  otherOptionText?: string;
  spreadToColumns?: boolean;
  minSelections?: number;
  maxSelections?: number;
  defaultCheckboxes?: string[];
  width?: number;
  min?: number;
  max?: number;
  imageHeight?: number;
  linkImage?: boolean;
  fileReference?: string;
  intervalAmount?: number;
  noDecimals?: boolean;
  allowNegative?: boolean;
  showResetButton?: boolean;
  showPrintButton?: boolean;
  resetButtonText?: string;
  printButtonText?: string;
  ratingIcon?: 'star' | 'heart' | 'lightbulb' | 'zap' | 'flag' | 'shield' | 'plus';
  ratingAmount?: number;
  lowestRatingText?: string;
  highestRatingText?: string;
  lowestRatingValue?: number;
  highestRatingValue?: number;
  termsLink?: string;
  termsAcceptedText?: string;
  showLabel?: boolean;
  widgetAlignment?: 'left' | 'center' | 'right';
  termsTheme?: string;
  hideUncheckedItems?: boolean;
  showOtherField?: boolean;
  separator?: string;
}

interface FormSection {
  id: string;
  title: string;
  fields: FormField[];
  icon?: string;
}

interface FormScreen {
  id: string;
  name: string;
  sections: FormSection[];
  icon?: string;
}

const ELEMENT_TYPES = [
  { category: 'Quick Elements', items: [
    { type: 'heading', label: 'Heading', icon: <Type size={18} /> },
    { type: 'fullname', label: 'Full Name', icon: <User size={18} /> },
    { type: 'email', label: 'Email', icon: <Mail size={18} /> },
    { type: 'address', label: 'Address', icon: <MapPin size={18} /> },
    { type: 'tel', label: 'Phone', icon: <Phone size={18} /> },
    { type: 'date', label: 'Date Picker', icon: <Calendar size={18} /> },
    { type: 'appointment', label: 'Appointment', icon: <CalendarCheck size={18} /> },
    { type: 'signature', label: 'Signature', icon: <PenTool size={18} /> },
    { type: 'fill_blank', label: 'Fill in the Blank', icon: <AlignLeft size={18} /> },
  ]},
  { category: 'Basic Elements', items: [
    { type: 'text', label: 'Short Text', icon: <AlignLeft size={18} /> },
    { type: 'textarea', label: 'Long Text', icon: <FileText size={18} /> },
    { type: 'paragraph', label: 'Paragraph', icon: <Type size={18} /> },
    { type: 'dropdown', label: 'Dropdown', icon: <List size={18} /> },
    { type: 'radio', label: 'Single Choice', icon: <Circle size={18} /> },
    { type: 'checkbox', label: 'Multiple Choice', icon: <CheckSquare size={18} /> },
    { type: 'number', label: 'Number', icon: <Hash size={18} /> },
    { type: 'image', label: 'Image', icon: <ImageIcon size={18} /> },
    { type: 'file', label: 'File Upload', icon: <Upload size={18} /> },
    { type: 'time', label: 'Time', icon: <Clock3 size={18} /> },
    { type: 'spinner', label: 'Spinner', icon: <RefreshCw size={18} /> },
    { type: 'switch', label: 'Switch', icon: <ToggleRight size={18} /> },
    { type: 'submit', label: 'Submit', icon: <MousePointerClick size={18} /> },
  ]},
  { category: 'Survey Elements', items: [
    { type: 'star', label: 'Star Rating', icon: <Star size={18} /> },
    { type: 'scale', label: 'Scale Rating', icon: <BarChart3 size={18} /> },
  ]},
  { category: 'Widgets', items: [
    { type: 'terms', label: 'Terms & Conditions', icon: <FileCheck size={18} /> },
    { type: 'checklist', label: 'Checklist', icon: <ClipboardCheck size={18} /> },
    { type: 'dynamic_dropdown', label: 'Dynamic Dropdown', icon: <Layers size={18} /> },
  ]},
  { category: 'Page Elements', items: [
    { type: 'divider', label: 'Divider', icon: <Minus size={18} /> },
    { type: 'section_collapse', label: 'Section Collapse', icon: <Maximize2 size={18} /> },
    { type: 'page_break', label: 'Page Break', icon: <SeparatorHorizontal size={18} /> },
  ]}
];

const LUCIDE_ICONS: { [key: string]: any } = {};
Object.keys(AllIcons).forEach(key => {
  const icon = (AllIcons as any)[key];
  if (typeof icon === 'function' || (typeof icon === 'object' && icon.$$typeof)) {
    // Strictly include components that start with uppercase and are likely icons
    // Exclude known non-icon exports from lucide-react
    const nonIconExports = ['createLucideIcon', 'LucideReact', 'Icon', 'LucideIcon', 'LucideProps', 'default', 'React'];
    if (/^[A-Z]/.test(key) && !nonIconExports.includes(key) && key.length > 2) {
      LUCIDE_ICONS[key] = icon;
    }
  }
});

const DEFAULT_SCREENS: FormScreen[] = [
  {
    id: 'screen-1',
    name: 'Welcome Screen',
    sections: [
      {
        id: 'section-1',
        title: 'General Information',
        fields: [
          { id: 'field-1', type: 'heading', label: 'Welcome!', subheader: 'Please fill out the form below', placeholder: '', required: false, alignment: 'left', size: 'large', imageAlign: 'left', verticalAlign: 'middle', imageWidth: 70 }
        ]
      }
    ]
  }
];

const FormBuilder: React.FC = () => {
  const { formType } = useParams<{ formType: string }>();
  const { profile } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [screens, setScreens] = useState<FormScreen[]>(DEFAULT_SCREENS);

  const [activeScreenId, setActiveScreenId] = useState('screen-1');
  const [isElementsOpen, setIsElementsOpen] = useState(false);
  const [sidebarTab, setSidebarTab] = useState<'BASIC' | 'PAYMENTS' | 'WIDGETS'>('BASIC');
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);
  
  const selectedField = useMemo(() => {
    if (!selectedFieldId) return null;
    for (const screen of screens) {
      for (const section of screen.sections) {
        const field = section.fields.find(f => f.id === selectedFieldId);
        if (field) return field;
      }
    }
    return null;
  }, [screens, selectedFieldId]);

  const [selectedTab, setSelectedTab] = useState('GENERAL');
  const [draggedScreenIndex, setDraggedScreenIndex] = useState<number | null>(null);
  const [hoveredScreenId, setHoveredScreenId] = useState<string | null>(null);
  const [draggedFieldId, setDraggedFieldId] = useState<string | null>(null);
  const [draggedFromSectionId, setDraggedFromSectionId] = useState<string | null>(null);
  const [isWidgetModalOpen, setIsWidgetModalOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [previewValues, setPreviewValues] = useState<Record<string, any>>({});
  const [previewScreenIndex, setPreviewScreenIndex] = useState(0);
  const [showFieldDetails, setShowFieldDetails] = useState(false);
  const [isIconModalOpen, setIsIconModalOpen] = useState(false);
  const [activeIconTarget, setActiveIconTarget] = useState<{ id: string, type: 'screen' | 'section' } | null>(null);
  const [iconSearchTerm, setIconSearchTerm] = useState('');
  const [iconDisplayCount, setIconDisplayCount] = useState(60);

  useEffect(() => {
    const loadForm = async () => {
      if (!formType) return;
      
      setIsLoading(true);
      try {
        const savedForm = await formsService.getForm(formType);
        if (savedForm && savedForm.structure) {
          // Reconstruct the screens array from normalized structure
          const inflatedScreens: FormScreen[] = savedForm.structure.screenIds.map(screenId => {
            const screenData = savedForm.structure.screens[screenId];
            if (!screenData) return null;

            return {
              id: screenData.id,
              name: screenData.name,
              icon: screenData.icon,
              sections: (screenData.sectionIds || []).map(sectionId => {
                const sectionData = savedForm.structure.sections[sectionId];
                if (!sectionData) return null;

                return {
                  id: sectionData.id,
                  title: sectionData.title,
                  icon: sectionData.icon,
                  fields: (sectionData.fieldIds || []).map(fieldId => savedForm.structure.fields[fieldId]).filter(Boolean)
                };
              }).filter(Boolean) as FormSection[]
            };
          }).filter(Boolean) as FormScreen[];

          if (inflatedScreens.length > 0) {
            setScreens(inflatedScreens);
            setActiveScreenId(inflatedScreens[0].id);
          } else {
            setScreens(DEFAULT_SCREENS);
            setActiveScreenId(DEFAULT_SCREENS[0].id);
          }
        } else {
          setScreens(DEFAULT_SCREENS);
          setActiveScreenId(DEFAULT_SCREENS[0].id);
        }
        setSelectedFieldId(null);
      } catch (error) {
        console.error('Error loading form:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadForm();
  }, [formType]);

  const addScreen = () => {
    const newScreen = { id: `screen-${Math.random().toString(36).substr(2, 5)}`, name: `New Screen ${screens.length + 1}`, sections: [] };
    setScreens([...screens, newScreen]);
    setActiveScreenId(newScreen.id);
  };

  const removeScreen = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (screens.length === 1) return;
    const newScreens = screens.filter(s => s.id !== id);
    setScreens(newScreens);
    if (activeScreenId === id) setActiveScreenId(newScreens[0].id);
  };

  const addSection = (screenId: string) => {
    const newSectionId = `section-${Math.random().toString(36).substr(2, 5)}`;
    setScreens(screens.map(screen => {
      if (screen.id === screenId) {
        return {
          ...screen,
          sections: [...screen.sections, { id: newSectionId, title: `New Section ${screen.sections.length + 1}`, fields: [] }]
        };
      }
      return screen;
    }));
    return newSectionId;
  };

  const addField = (screenId: string, sectionId: string, type: string, label: string) => {
    setScreens(screens.map(screen => {
      if (screen.id === screenId) {
        return {
          ...screen,
          sections: screen.sections.map(section => {
            if (section.id === sectionId) {
              const newField: FormField = { 
                id: `field-${Math.random().toString(36).substr(2, 5)}`, 
                type, 
                label: type === 'fullname' || type === 'address' || type === 'image' || type === 'file' || type === 'time' || type === 'star' || type === 'scale' || type === 'terms' || type === 'checklist' ? (type === 'star' || type === 'scale' || type === 'checklist' ? 'Type a question' : (type === 'terms' ? 'Terms and Conditions' : label)) : (type === 'text' || type === 'textarea' || type === 'dropdown' || type === 'radio' || type === 'checkbox' || type === 'number' || type === 'spinner' || type === 'submit' ? (type === 'submit' ? 'Submit' : 'Type a question') : label), 
                placeholder: type === 'heading' || type === 'fullname' || type === 'address' || type === 'image' || type === 'file' || type === 'submit' || type === 'star' || type === 'scale' || type === 'terms' || type === 'checklist' ? (type === 'terms' ? 'I agree to {terms & conditions}.' : '') : (type === 'text' || type === 'textarea' ? '' : (type === 'dropdown' ? 'Please Select' : (type === 'number' || type === 'spinner' ? 'e.g., 23' : (type === 'time' ? 'HH : MM' : `Enter ${label}...`)))),
                required: type === 'terms' ? true : false,
                alignment: (type === 'heading' || type === 'image' || type === 'file' || type === 'time' || type === 'spinner' || type === 'submit' || type === 'star' || type === 'scale' || type === 'terms' || type === 'checklist') ? (type === 'submit' ? 'center' : 'top') : 'top',
                size: (type === 'heading' || type === 'submit') ? (type === 'heading' ? 'large' : 'medium') : 'default'
              };
              if (type === 'text') { newField.subheader = 'Type a sublabel'; newField.validationType = 'None'; newField.dynamicWidth = true; }
              if (type === 'textarea') { newField.subheader = 'Type a sublabel'; newField.height = 163; newField.editorMode = 'PLAIN TEXT'; newField.dynamicWidth = true; }
              if (type === 'number') { newField.label = 'Number'; newField.subheader = 'Type a sublabel'; newField.dynamicWidth = true; newField.width = 310; newField.min = 0; newField.max = 100; }
              if (type === 'spinner') { newField.subheader = 'Type a sublabel'; newField.dynamicWidth = true; newField.width = 310; newField.min = 0; newField.max = 100; newField.intervalAmount = 1; newField.noDecimals = false; newField.allowNegative = false; }
              if (type === 'star') { newField.subheader = 'Type a sublabel'; newField.ratingIcon = 'star'; newField.ratingAmount = 5; }
              if (type === 'scale') { newField.lowestRatingText = 'Worst'; newField.highestRatingText = 'Best'; newField.lowestRatingValue = 1; newField.highestRatingValue = 5; }
              if (type === 'terms') { newField.termsLink = 'www.example.com'; newField.termsAcceptedText = 'Accepted'; newField.showLabel = false; newField.widgetAlignment = 'left'; newField.width = 580; newField.height = 50; newField.termsTheme = 'Default'; }
              if (type === 'checklist') { newField.options = 'Option 1\nOption 2\nOption 3'; newField.hideUncheckedItems = false; newField.showOtherField = false; newField.otherOptionText = 'Other'; newField.showLabel = true; newField.widgetAlignment = 'left'; newField.width = 310; }
              if (type === 'dynamic_dropdown') { newField.label = 'Dynamic Dropdowns'; newField.options = 'Group A\n Option A1\n Option A2\nGroup B\n Option B1'; newField.width = 400; newField.height = 50; newField.separator = ''; newField.showLabel = true; newField.widgetAlignment = 'left'; }
              if (type === 'submit') { newField.buttonText = 'Submit'; newField.alignment = 'center'; newField.size = 'medium'; newField.showResetButton = false; newField.showPrintButton = false; newField.resetButtonText = 'Clear'; newField.printButtonText = 'Print'; }
              if (type === 'image') { newField.imageWidth = 120; newField.imageHeight = 100; newField.imageAlign = 'center'; newField.fileReference = 'Image'; newField.alignment = 'left'; }
              if (type === 'file') { newField.subheader = 'Type a sublabel'; newField.buttonText = 'Browse Files'; newField.fileTypes = 'pdf, doc, docx, xls, xlsx, csv, txt, rtf, html, zip, mp3, wma, mpg, flv, avi, jpg, jpeg, png, gif'; newField.maxFileSize = 10854; newField.minFileSize = 0; newField.validateFileSize = 'Yes'; newField.alignment = 'top'; }
              if (type === 'time') { newField.subheader = 'Hour Minutes'; newField.timeFormat = 'AM/PM'; newField.limitTimePeriod = 'BOTH'; newField.hourLabel = 'Hour'; newField.minutesLabel = 'Minutes'; newField.untilText = 'Until'; newField.alignment = 'top'; }
              if (type === 'dropdown') { newField.subheader = 'Type a sublabel'; newField.options = 'Option 1\nOption 2\nOption 3'; newField.dynamicWidth = true; newField.visibleOptions = 1; }
              if (type === 'radio') { newField.options = 'Type option 1\nType option 2\nType option 3\nType option 4'; newField.otherOptionText = 'Other'; }
              if (type === 'checkbox') { newField.options = 'Type option 1\nType option 2\nType option 3\nType option 4'; newField.otherOptionText = 'Other'; newField.defaultCheckboxes = []; }
              if (type === 'heading') { newField.subheader = 'Type a subheader'; newField.alignment = 'left'; newField.size = 'large'; newField.imageAlign = 'left'; newField.verticalAlign = 'middle'; newField.imageWidth = 70; }
              if (type === 'fullname') { 
                newField.subLabel1 = 'First Name'; 
                newField.subLabel2 = 'Last Name'; 
                newField.prefixChoices = 'Mr.|Mrs.'; 
                newField.prefixType = 'dropdown'; 
                newField.placeholders = ['', '', '', ''];
                newField.prefixLabel = 'Prefix';
                newField.middleNameLabel = 'Middle Name';
                newField.suffixLabel = 'Suffix';
              }
              if (type === 'email') newField.subheader = 'example@example.com';
              if (type === 'address') { 
                newField.subLabels = ['Street Address', 'Street Address Line 2', 'City', 'State / Province', 'Postal / Zip Code', 'Country']; 
                newField.showAddressFields = ['Street Address', 'Street Address 2', 'City', 'State', 'Postal/Zip Code', 'Country'];
                newField.stateOptionType = 'textbox';
              }
              if (type === 'tel') {
                newField.label = 'Phone Number';
                newField.placeholder = '(000) 000-0000';
                newField.subheader = 'Please enter a valid phone number.';
                newField.inputMask = true;
                newField.maskValue = '(###) ###-####';
              }
              if (type === 'date') {
                newField.label = 'Date';
                newField.placeholder = 'MM-DD-YYYY';
                newField.subheader = 'Date';
                newField.dateSeparator = '-';
                newField.dateFormat = 'MM-DD-YYYY';
                newField.defaultDateType = 'NONE';
                newField.liteMode = true;
                newField.validateLiteMode = true;
                newField.showTimeField = false;
                newField.timeFormat = 'AM/PM';
              }
              return { ...section, fields: [...section.fields, newField] };
            }
            return section;
          })
        };
      }
      return screen;
    }));
  };

  const deleteField = (id: string) => {
    setScreens(screens.map(screen => ({
      ...screen,
      sections: screen.sections.map(section => ({
        ...section,
        fields: section.fields.filter(field => field.id !== id)
      }))
    })));
    if (selectedField?.id === id) setSelectedFieldId(null);
  };

  const handleElementClick = (type: string, label: string) => {
    if (selectedField) {
      setScreens(prev => prev.map(screen => {
        if (screen.id !== activeScreenId) return screen;
        return {
          ...screen,
          sections: screen.sections.map(section => {
            const fieldIndex = section.fields.findIndex(f => f.id === selectedField.id);
            if (fieldIndex === -1) return section;
            const newField: FormField = { 
              id: `field-${Date.now()}`, 
              type, 
              label: type === 'fullname' || type === 'address' || type === 'image' || type === 'file' || type === 'time' || type === 'submit' || type === 'star' || type === 'scale' || type === 'terms' || type === 'checklist' ? (type === 'submit' ? 'Submit' : (type === 'star' || type === 'scale' || type === 'checklist' ? 'Type a question' : (type === 'terms' ? 'Terms and Conditions' : label))) : (type === 'text' || type === 'textarea' || type === 'dropdown' || type === 'radio' || type === 'checkbox' || type === 'number' || type === 'spinner' ? 'Type a question' : label), 
              placeholder: type === 'heading' || type === 'fullname' || type === 'address' || type === 'image' || type === 'file' || type === 'submit' || type === 'star' || type === 'scale' || type === 'terms' || type === 'checklist' ? (type === 'terms' ? 'I agree to {terms & conditions}.' : '') : (type === 'text' || type === 'textarea' ? '' : (type === 'dropdown' ? 'Please Select' : (type === 'number' || type === 'spinner' ? 'e.g., 23' : (type === 'time' ? 'HH : MM' : `Enter ${label}...`)))),
              required: type === 'terms' ? true : false,
              alignment: (type === 'heading' || type === 'image' || type === 'file' || type === 'time' || type === 'spinner' || type === 'submit' || type === 'star' || type === 'scale' || type === 'terms' || type === 'checklist') ? (type === 'submit' ? 'center' : 'top') : 'top',
              size: (type === 'heading' || type === 'submit') ? (type === 'heading' ? 'large' : 'medium') : 'default'
            };
            if (type === 'text') { newField.subheader = 'Type a sublabel'; newField.validationType = 'None'; newField.dynamicWidth = true; }
            if (type === 'textarea') { newField.subheader = 'Type a sublabel'; newField.height = 163; newField.editorMode = 'PLAIN TEXT'; newField.dynamicWidth = true; }
            if (type === 'number') { newField.label = 'Number'; newField.subheader = 'Type a sublabel'; newField.dynamicWidth = true; newField.width = 310; newField.min = 0; newField.max = 100; }
            if (type === 'spinner') { newField.subheader = 'Type a sublabel'; newField.dynamicWidth = true; newField.width = 310; newField.min = 0; newField.max = 100; newField.intervalAmount = 1; newField.noDecimals = false; newField.allowNegative = false; }
            if (type === 'star') { newField.subheader = 'Type a sublabel'; newField.ratingIcon = 'star'; newField.ratingAmount = 5; }
            if (type === 'scale') { newField.lowestRatingText = 'Worst'; newField.highestRatingText = 'Best'; newField.lowestRatingValue = 1; newField.highestRatingValue = 5; }
            if (type === 'terms') { newField.termsLink = 'www.example.com'; newField.termsAcceptedText = 'Accepted'; newField.showLabel = false; newField.widgetAlignment = 'left'; newField.width = 580; newField.height = 50; newField.termsTheme = 'Default'; }
            if (type === 'checklist') { newField.options = 'Option 1\nOption 2\nOption 3'; newField.hideUncheckedItems = false; newField.showOtherField = false; newField.otherOptionText = 'Other'; newField.showLabel = true; newField.widgetAlignment = 'left'; newField.width = 310; }
            if (type === 'dynamic_dropdown') { newField.label = 'Dynamic Dropdowns'; newField.options = 'Group A\n Option A1\n Option A2\nGroup B\n Option B1'; newField.width = 400; newField.height = 50; newField.separator = ''; newField.showLabel = true; newField.widgetAlignment = 'left'; }
            if (type === 'submit') { newField.buttonText = 'Submit'; newField.alignment = 'center'; newField.size = 'medium'; newField.showResetButton = false; newField.showPrintButton = false; newField.resetButtonText = 'Clear'; newField.printButtonText = 'Print'; }
            if (type === 'image') { newField.imageWidth = 120; newField.imageHeight = 100; newField.imageAlign = 'center'; newField.fileReference = 'Image'; newField.alignment = 'left'; }
            if (type === 'file') { newField.subheader = 'Type a sublabel'; newField.buttonText = 'Browse Files'; newField.fileTypes = 'pdf, doc, docx, xls, xlsx, csv, txt, rtf, html, zip, mp3, wma, mpg, flv, avi, jpg, jpeg, png, gif'; newField.maxFileSize = 10854; newField.minFileSize = 0; newField.validateFileSize = 'Yes'; newField.alignment = 'top'; }
            if (type === 'time') { newField.subheader = 'Hour Minutes'; newField.timeFormat = 'AM/PM'; newField.limitTimePeriod = 'BOTH'; newField.hourLabel = 'Hour'; newField.minutesLabel = 'Minutes'; newField.untilText = 'Until'; newField.alignment = 'top'; }
            if (type === 'dropdown') { newField.subheader = 'Type a sublabel'; newField.options = 'Option 1\nOption 2\nOption 3'; newField.dynamicWidth = true; newField.visibleOptions = 1; }
            if (type === 'switch') { newField.label = 'Switch'; newField.subheader = 'Type a sublabel'; newField.options = 'ON\nOFF'; }
            if (type === 'radio') { newField.options = 'Type option 1\nType option 2\nType option 3\nType option 4'; newField.otherOptionText = 'Other'; }
            if (type === 'checkbox') { newField.options = 'Type option 1\nType option 2\nType option 3\nType option 4'; newField.otherOptionText = 'Other'; newField.defaultCheckboxes = []; }
            if (type === 'heading') { newField.subheader = 'Type a subheader'; newField.imageAlign = 'left'; newField.verticalAlign = 'middle'; newField.imageWidth = 70; newField.alignment = 'left'; }
            if (type === 'fullname') { 
              newField.prefixChoices = 'Mr.|Mrs.'; 
              newField.prefixType = 'dropdown'; 
              newField.placeholders = ['', '', '', ''];
              newField.prefixLabel = 'Prefix';
              newField.middleNameLabel = 'Middle Name';
              newField.suffixLabel = 'Suffix';
            }
            if (type === 'address') { 
              newField.subLabels = ['Street Address', 'Street Address Line 2', 'City', 'State / Province', 'Postal / Zip Code', 'Country']; 
              newField.showAddressFields = ['Street Address', 'Street Address 2', 'City', 'State', 'Postal/Zip Code', 'Country'];
              newField.stateOptionType = 'textbox';
            }
            if (type === 'tel') {
              newField.label = 'Phone Number';
              newField.placeholder = '(000) 000-0000';
              newField.subheader = 'Please enter a valid phone number.';
              newField.inputMask = true;
              newField.maskValue = '(###) ###-####';
            }
            if (type === 'date') {
              newField.label = 'Date';
              newField.placeholder = 'MM-DD-YYYY';
              newField.subheader = 'Date';
              newField.dateSeparator = '-';
              newField.dateFormat = 'MM-DD-YYYY';
              newField.defaultDateType = 'NONE';
              newField.liteMode = true;
              newField.validateLiteMode = true;
              newField.showTimeField = false;
              newField.timeFormat = 'AM/PM';
            }
            const newFields = [...section.fields];
            newFields.splice(fieldIndex + 1, 0, newField);
            return { ...section, fields: newFields };
          })
        };
      }));
      return;
    }
    const screenIndex = screens.findIndex(s => s.id === activeScreenId);
    if (screenIndex === -1) return;
    const screen = screens[screenIndex];
    if (screen.sections.length === 0) {
      setScreens(prev => prev.map(s => {
        if (s.id === activeScreenId) {
          const newField: FormField = { 
            id: `field-${Date.now()}`, 
            type, 
            label: type === 'fullname' || type === 'address' || type === 'image' || type === 'file' || type === 'time' || type === 'submit' || type === 'star' || type === 'scale' || type === 'terms' || type === 'checklist' ? (type === 'submit' ? 'Submit' : (type === 'star' || type === 'scale' || type === 'checklist' ? 'Type a question' : (type === 'terms' ? 'Terms and Conditions' : label))) : (type === 'text' || type === 'textarea' || type === 'dropdown' || type === 'radio' || type === 'checkbox' || type === 'number' || type === 'spinner' ? 'Type a question' : label), 
            placeholder: type === 'heading' || type === 'fullname' || type === 'address' || type === 'image' || type === 'file' || type === 'submit' || type === 'star' || type === 'scale' || type === 'terms' || type === 'checklist' ? (type === 'terms' ? 'I agree to {terms & conditions}.' : '') : (type === 'text' || type === 'textarea' ? '' : (type === 'dropdown' ? 'Please Select' : (type === 'number' || type === 'spinner' ? 'e.g., 23' : (type === 'time' ? 'HH : MM' : `Enter ${label}...`)))),
            required: type === 'terms' ? true : false,
            alignment: (type === 'heading' || type === 'image' || type === 'file' || type === 'time' || type === 'spinner' || type === 'submit' || type === 'star' || type === 'scale' || type === 'terms' || type === 'checklist') ? (type === 'submit' ? 'center' : (type === 'terms' ? 'top' : 'top')) : 'top',
            size: (type === 'heading' || type === 'submit') ? (type === 'heading' ? 'large' : 'medium') : 'default'
          };
          if (type === 'text') { newField.subheader = 'Type a sublabel'; newField.validationType = 'None'; newField.dynamicWidth = true; }
          if (type === 'textarea') { newField.subheader = 'Type a sublabel'; newField.height = 163; newField.editorMode = 'PLAIN TEXT'; newField.dynamicWidth = true; }
          if (type === 'number') { newField.label = 'Number'; newField.subheader = 'Type a sublabel'; newField.dynamicWidth = true; newField.width = 310; newField.min = 0; newField.max = 100; }
          if (type === 'spinner') { newField.subheader = 'Type a sublabel'; newField.dynamicWidth = true; newField.width = 310; newField.min = 0; newField.max = 100; newField.intervalAmount = 1; newField.noDecimals = false; newField.allowNegative = false; }
          if (type === 'star') { newField.subheader = 'Type a sublabel'; newField.ratingIcon = 'star'; newField.ratingAmount = 5; }
          if (type === 'scale') { newField.lowestRatingText = 'Worst'; newField.highestRatingText = 'Best'; newField.lowestRatingValue = 1; newField.highestRatingValue = 5; }
          if (type === 'terms') { newField.termsLink = 'www.example.com'; newField.termsAcceptedText = 'Accepted'; newField.showLabel = false; newField.widgetAlignment = 'left'; newField.width = 580; newField.height = 50; newField.termsTheme = 'Default'; }
          if (type === 'checklist') { newField.options = 'Option 1\nOption 2\nOption 3'; newField.hideUncheckedItems = false; newField.showOtherField = false; newField.otherOptionText = 'Other'; newField.showLabel = true; newField.widgetAlignment = 'left'; newField.width = 310; }
          if (type === 'dynamic_dropdown') { newField.label = 'Dynamic Dropdowns'; newField.options = 'Group A\n Option A1\n Option A2\nGroup B\n Option B1'; newField.width = 400; newField.height = 50; newField.separator = ''; newField.showLabel = true; newField.widgetAlignment = 'left'; }
          if (type === 'submit') { newField.buttonText = 'Submit'; newField.alignment = 'center'; newField.size = 'medium'; newField.showResetButton = false; newField.showPrintButton = false; newField.resetButtonText = 'Clear'; newField.printButtonText = 'Print'; }
          if (type === 'image') { newField.imageWidth = 120; newField.imageHeight = 100; newField.imageAlign = 'center'; newField.fileReference = 'Image'; newField.alignment = 'left'; }
          if (type === 'file') { newField.subheader = 'Type a sublabel'; newField.buttonText = 'Browse Files'; newField.fileTypes = 'pdf, doc, docx, xls, xlsx, csv, txt, rtf, html, zip, mp3, wma, mpg, flv, avi, jpg, jpeg, png, gif'; newField.maxFileSize = 10854; newField.minFileSize = 0; newField.validateFileSize = 'Yes'; newField.alignment = 'top'; }
          if (type === 'time') { newField.subheader = 'Hour Minutes'; newField.timeFormat = 'AM/PM'; newField.limitTimePeriod = 'BOTH'; newField.hourLabel = 'Hour'; newField.minutesLabel = 'Minutes'; newField.untilText = 'Until'; newField.alignment = 'top'; }
          if (type === 'dropdown') { newField.subheader = 'Type a sublabel'; newField.options = 'Option 1\nOption 2\nOption 3'; newField.dynamicWidth = true; newField.visibleOptions = 1; }
          if (type === 'radio') { newField.options = 'Type option 1\nType option 2\nType option 3\nType option 4'; newField.otherOptionText = 'Other'; }
          if (type === 'checkbox') { newField.options = 'Type option 1\nType option 2\nType option 3\nType option 4'; newField.otherOptionText = 'Other'; newField.defaultCheckboxes = []; }
          if (type === 'heading') { newField.subheader = 'Type a subheader'; newField.imageAlign = 'left'; newField.verticalAlign = 'middle'; newField.imageWidth = 70; newField.alignment = 'left'; }
          if (type === 'fullname') { 
            newField.prefixChoices = 'Mr.|Mrs.'; 
            newField.prefixType = 'dropdown'; 
            newField.placeholders = ['', '', '', ''];
            newField.prefixLabel = 'Prefix';
            newField.middleNameLabel = 'Middle Name';
            newField.suffixLabel = 'Suffix';
          }
          if (type === 'address') { 
            newField.subLabels = ['Street Address', 'Street Address Line 2', 'City', 'State / Province', 'Postal / Zip Code', 'Country']; 
            newField.showAddressFields = ['Street Address', 'Street Address 2', 'City', 'State', 'Postal/Zip Code', 'Country'];
            newField.stateOptionType = 'textbox';
          }
          if (type === 'tel') {
            newField.label = 'Phone Number';
            newField.placeholder = '(000) 000-0000';
            newField.subheader = 'Please enter a valid phone number.';
            newField.inputMask = true;
            newField.maskValue = '(###) ###-####';
          }
          if (type === 'date') {
            newField.label = 'Date';
            newField.placeholder = 'MM-DD-YYYY';
            newField.subheader = 'Date';
            newField.dateSeparator = '-';
            newField.dateFormat = 'MM-DD-YYYY';
            newField.defaultDateType = 'NONE';
            newField.liteMode = true;
            newField.validateLiteMode = true;
            newField.showTimeField = false;
            newField.timeFormat = 'AM/PM';
          }
          const newSection = { id: `section-auto`, title: 'New Section', fields: [newField] };
          return { ...s, sections: [newSection] };
        }
        return s;
      }));
    } else {
      addField(activeScreenId, screen.sections[screen.sections.length - 1].id, type, label);
    }
  };
  const handleUniqueNameChange = (newName: string) => {
    if (!selectedField) return;
    updateField(selectedField.id, { uniqueName: newName });
  };

  const handleFieldIdChange = (newId: string) => {
    if (!selectedField || !newId) return;
    const oldId = selectedField.id;
    if (oldId === newId) return;

    // Check for duplicate ID
    const allFields = screens.flatMap(s => s.sections.flatMap(sec => sec.fields));
    if (allFields.some(f => f.id === newId)) {
      alert(`The field ID "${newId}" is already in use.`);
      return;
    }

    setScreens(prev => prev.map(screen => ({
      ...screen,
      sections: screen.sections.map(section => ({
        ...section,
        fields: section.fields.map(field => field.id === oldId ? { ...field, id: newId } : field)
      }))
    })));
    
    setSelectedFieldId(newId);
  };

  const validateUniqueName = () => {
    if (!selectedField) return;
    const name = selectedField.uniqueName || selectedField.label?.toLowerCase().replace(/\s+/g, '_');
    const allFields = screens.flatMap(s => s.sections.flatMap(sec => sec.fields));
    const isDuplicate = allFields.some(f => f.id !== selectedField.id && (f.uniqueName === name || (!f.uniqueName && f.label?.toLowerCase().replace(/\s+/g, '_') === name)));
    
    if (isDuplicate) {
      alert(`Warning: The unique name "${name}" is already in use by another field.`);
    }
  };


  const updateSectionTitle = (id: string, title: string) => {
    setScreens(prev => prev.map(screen => ({
      ...screen,
      sections: screen.sections.map(section => 
        section.id === id ? { ...section, title } : section
      )
    })));
  };

  const updateSectionIcon = (id: string, icon: string) => {
    setScreens(prev => prev.map(screen => ({
      ...screen,
      sections: screen.sections.map(section => 
        section.id === id ? { ...section, icon } : section
      )
    })));
    setIsIconModalOpen(false);
    setActiveIconTarget(null);
  };

  const updateScreenIcon = (id: string, icon: string) => {
    setScreens(prev => prev.map(screen => 
      screen.id === id ? { ...screen, icon } : screen
    ));
    setIsIconModalOpen(false);
    setActiveIconTarget(null);
  };

  const updateScreenName = (id: string, name: string) => {
    setScreens(prev => prev.map(screen => 
      screen.id === id ? { ...screen, name } : screen
    ));
  };


  const renderLabelIcon = (field: FormField) => {
    if (field.showIcon && field.icon && LUCIDE_ICONS[field.icon]) {
      const IconComp = LUCIDE_ICONS[field.icon];
      return <IconComp size={field.iconSize || 18} style={{ marginRight: '4px', color: '#64748b', flexShrink: 0 }} />;
    }
    return null;
  };

  const updateField = (id: string, updates: Partial<FormField>) => {
    setScreens(prev => prev.map(s => ({
      ...s,
      sections: s.sections.map(sec => ({
        ...sec,
        fields: sec.fields.map(f => f.id === id ? { ...f, ...updates } : f)
      }))
    })));
  };

  const renderPreviewField = (field: FormField) => {
    switch (field.type) {
      case 'heading':
        return (
          <div style={{ textAlign: field.alignment as any, marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: field.alignment === 'center' ? 'center' : field.alignment === 'right' ? 'flex-end' : 'flex-start' }}>
              {renderLabelIcon(field)}
              <h2 style={{ fontSize: field.size === 'large' ? '1.8rem' : '1.4rem', fontWeight: '700', color: '#111827', margin: 0 }}>{field.label}</h2>
            </div>
            {field.subheader && <p style={{ color: '#6b7280', marginTop: '4px', fontSize: '1rem' }}>{field.subheader}</p>}
          </div>
        );
      case 'text':
      case 'email':
      case 'tel':
      case 'number':
      case 'fullname':
        return <input type={field.type === 'number' ? 'number' : 'text'} placeholder={field.placeholder || field.label} style={{ ...DummyInputStyle, pointerEvents: 'auto', backgroundColor: '#fff', height: '45px' }} />;
      case 'textarea':
        return <textarea placeholder={field.placeholder || field.label} style={{ ...DummyInputStyle, pointerEvents: 'auto', minHeight: '120px', backgroundColor: '#fff' }} />;
      case 'dropdown':
        const isOpen = openDropdownId === field.id;
        const selectedValue = previewValues[field.id] || field.defaultValue || '';
        return (
          <div style={{ position: 'relative', width: '100%' }}>
            <div 
              onClick={(e) => {
                e.stopPropagation();
                setOpenDropdownId(isOpen ? null : field.id);
              }}
              style={{ ...DummyInputStyle, pointerEvents: 'auto', backgroundColor: '#fff', height: '48px', display: 'flex', alignItems: 'center', cursor: 'pointer', justifyContent: 'space-between', padding: '0 16px', border: isOpen ? '1px solid #99c12a' : '1px solid #e2e8f0', borderRadius: '12px', boxShadow: isOpen ? '0 0 0 4px rgba(153, 193, 42, 0.1)' : 'none', transition: 'all 0.2s' }}
            >
              <span style={{ color: selectedValue ? '#334155' : '#94a3b8', fontWeight: '600' }}>
                {selectedValue || field.placeholder || 'Please Select'}
              </span>
              <ChevronDown size={18} color={isOpen ? '#99c12a' : '#94a3b8'} style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }} />
            </div>
            
            {isOpen && (
              <div style={{ 
                position: 'absolute', 
                top: 'calc(100% + 8px)', 
                left: 0, 
                right: 0, 
                backgroundColor: 'white', 
                borderRadius: '16px', 
                boxShadow: '0 20px 40px -12px rgba(0,0,0,0.15)', 
                border: '1px solid #f1f5f9', 
                zIndex: 100,
                padding: '8px',
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
                maxHeight: '250px',
                overflowY: 'auto'
              }}>
                {(field.options || 'Option 1\nOption 2\nOption 3').split('\n').map((opt, i) => (
                  <div 
                    key={i} 
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreviewValues(prev => ({ ...prev, [field.id]: opt }));
                      setOpenDropdownId(null);
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#99c12a';
                      e.currentTarget.style.color = 'white';
                      e.currentTarget.style.fontWeight = '700';
                      const checkIcon = e.currentTarget.querySelector('svg');
                      if (checkIcon) checkIcon.setAttribute('stroke', 'white');
                    }}
                    onMouseLeave={(e) => {
                      const isItemChecked = opt === selectedValue;
                      e.currentTarget.style.backgroundColor = isItemChecked ? '#99c12a' : 'transparent';
                      e.currentTarget.style.color = isItemChecked ? 'white' : '#475569';
                      e.currentTarget.style.fontWeight = isItemChecked ? '700' : '500';
                      const checkIcon = e.currentTarget.querySelector('svg');
                      if (checkIcon) checkIcon.setAttribute('stroke', isItemChecked ? 'white' : '#475569');
                    }}
                    style={{ 
                      padding: '12px 16px', 
                      borderRadius: '10px', 
                      cursor: 'pointer', 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '12px',
                      backgroundColor: opt === selectedValue ? '#99c12a' : 'transparent',
                      color: opt === selectedValue ? 'white' : '#475569',
                      fontSize: '0.95rem',
                      fontWeight: opt === selectedValue ? '700' : '500',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <div style={{ width: '20px', display: 'flex', alignItems: 'center' }}>
                      {opt === selectedValue && <Check size={18} strokeWidth={3} />}
                    </div>
                    {opt}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case 'checkbox':
      case 'radio':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {field.options?.split('\n').map((opt, i) => (
              <label key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                <div style={{ width: '20px', height: '20px', border: '2px solid #d1d5db', borderRadius: field.type === 'radio' ? '50%' : '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: '10px', height: '10px', backgroundColor: 'transparent', borderRadius: field.type === 'radio' ? '50%' : '2px' }} />
                </div>
                <span style={{ fontSize: '0.95rem', color: '#374151' }}>{opt}</span>
              </label>
            ))}
          </div>
        );
      case 'terms':
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
            <input type="checkbox" style={{ width: '20px', height: '20px', cursor: 'pointer' }} />
            <span style={{ fontSize: '0.95rem', color: '#374151' }}>{parseTermsText(field.placeholder)}</span>
          </div>
        );
      case 'checklist':
        return (
          <div style={{ border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden', backgroundColor: 'white' }}>
            {field.options?.split('\n').map((opt, i) => (
              <div key={i} style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: i === (field.options?.split('\n').length || 0) - 1 ? 'none' : '1px solid #f3f4f6' }}>
                <input type="checkbox" style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
                <span style={{ fontSize: '0.95rem', color: '#374151' }}>{opt}</span>
              </div>
            ))}
          </div>
        );
      case 'dynamic_dropdown':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ position: 'relative' }}>
              <select style={{ ...DummyInputStyle, pointerEvents: 'auto', backgroundColor: '#fff', height: '45px', appearance: 'none' }}><option>Select Group</option></select>
              <ChevronDown size={16} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', pointerEvents: 'none' }} />
            </div>
            <div style={{ position: 'relative' }}>
              <select style={{ ...DummyInputStyle, pointerEvents: 'auto', backgroundColor: '#fff', height: '45px', appearance: 'none' }}><option>Select Option</option></select>
              <ChevronDown size={16} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', pointerEvents: 'none' }} />
            </div>
          </div>
        );
      case 'star':
        return (
          <div style={{ display: 'flex', gap: '8px' }}>
            {[1, 2, 3, 4, 5].map(n => <Star key={n} size={28} color="#d1d5db" />)}
          </div>
        );
      case 'address':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {(field.showAddressFields || ['Street Address', 'Street Address 2', 'City', 'State', 'Postal/Zip Code', 'Country']).includes('Street Address') && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <input style={{ ...DummyInputStyle, pointerEvents: 'auto', backgroundColor: '#fff', height: '45px' }} placeholder="Street Address" />
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{field.subLabels?.[0] || 'Street Address'}</span>
              </div>
            )}
            {(field.showAddressFields || ['Street Address', 'Street Address 2', 'City', 'State', 'Postal/Zip Code', 'Country']).includes('Street Address 2') && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <input style={{ ...DummyInputStyle, pointerEvents: 'auto', backgroundColor: '#fff', height: '45px' }} placeholder="Street Address Line 2" />
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{field.subLabels?.[1] || 'Street Address Line 2'}</span>
              </div>
            )}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {(field.showAddressFields || ['Street Address', 'Street Address 2', 'City', 'State', 'Postal/Zip Code', 'Country']).includes('City') && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <input style={{ ...DummyInputStyle, pointerEvents: 'auto', backgroundColor: '#fff', height: '45px' }} placeholder="City" />
                  <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{field.subLabels?.[2] || 'City'}</span>
                </div>
              )}
              {(field.showAddressFields || ['Street Address', 'Street Address 2', 'City', 'State', 'Postal/Zip Code', 'Country']).includes('State') && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {field.stateOptionType === 'dropdown' ? (
                    <div style={{ position: 'relative' }}>
                      <select style={{ ...DummyInputStyle, pointerEvents: 'auto', backgroundColor: '#fff', height: '45px', appearance: 'none' }}>
                        <option value="">Select State</option>
                      </select>
                      <ChevronDown size={16} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', pointerEvents: 'none' }} />
                    </div>
                  ) : (
                    <input style={{ ...DummyInputStyle, pointerEvents: 'auto', backgroundColor: '#fff', height: '45px' }} placeholder="State" />
                  )}
                  <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{field.subLabels?.[3] || 'State / Province'}</span>
                </div>
              )}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {(field.showAddressFields || ['Street Address', 'Street Address 2', 'City', 'State', 'Postal/Zip Code', 'Country']).includes('Postal/Zip Code') && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <input style={{ ...DummyInputStyle, pointerEvents: 'auto', backgroundColor: '#fff', height: '45px' }} placeholder="Postal / Zip Code" />
                  <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{field.subLabels?.[4] || 'Postal / Zip Code'}</span>
                </div>
              )}
              {(field.showAddressFields || ['Street Address', 'Street Address 2', 'City', 'State', 'Postal/Zip Code', 'Country']).includes('Country') && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ position: 'relative' }}>
                    <select style={{ ...DummyInputStyle, pointerEvents: 'auto', backgroundColor: '#fff', height: '45px', appearance: 'none' }}>
                      <option value="">Please Select</option>
                    </select>
                    <ChevronDown size={16} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', pointerEvents: 'none' }} />
                  </div>
                  <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{field.subLabels?.[5] || 'Country'}</span>
                </div>
              )}
            </div>
          </div>
        );
      case 'switch':
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '50px', height: '26px', backgroundColor: '#e2e8f0', borderRadius: '13px', position: 'relative', cursor: 'pointer', transition: 'all 0.3s ease' }}>
              <div style={{ position: 'absolute', top: '3px', left: '3px', width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }} />
            </div>
            <span style={{ fontSize: '1rem', color: '#475569', fontWeight: '500' }}>{field.options?.split('\n')[1] || 'OFF'}</span>
          </div>
        );
      case 'divider':
        return <hr style={{ border: 'none', borderTop: '1px solid #e5e7eb', margin: '20px 0' }} />;
      default:
        return <div style={{ padding: '12px', backgroundColor: '#f3f4f6', borderRadius: '6px', fontSize: '0.85rem', color: '#6b7280', textAlign: 'center', border: '1px dashed #d1d5db' }}>Preview for "{field.type}" is coming soon.</div>;
    }
  };


  const duplicateField = (id: string) => {
    setScreens(prev => prev.map(screen => ({
      ...screen,
      sections: screen.sections.map(section => {
        const fieldIndex = section.fields.findIndex(f => f.id === id);
        if (fieldIndex === -1) return section;
        const fieldToCopy = section.fields[fieldIndex];
        const newField = { ...fieldToCopy, id: `field-${Math.random().toString(36).substr(2, 5)}` };
        const newFields = [...section.fields];
        newFields.splice(fieldIndex + 1, 0, newField);
        return { ...section, fields: newFields };
      })
    })));
  };

  const removeSection = (screenId: string, sectionId: string) => {
    setScreens(screens.map(screen => {
      if (screen.id === screenId) return { ...screen, sections: screen.sections.filter(s => s.id !== sectionId) };
      return screen;
    }));
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedScreenIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (draggedScreenIndex === null || draggedScreenIndex === index) return;
    const newScreens = [...screens];
    const item = newScreens.splice(draggedScreenIndex, 1)[0];
    newScreens.splice(index, 0, item);
    setScreens(newScreens);
    setDraggedScreenIndex(index);
  };

  const handleDragEnd = () => setDraggedScreenIndex(null);

  const handleFieldDragStart = (e: React.DragEvent, fieldId: string, sectionId: string) => {
    setDraggedFieldId(fieldId);
    setDraggedFromSectionId(sectionId);
    e.dataTransfer.effectAllowed = 'move';
    setTimeout(() => {
      const el = e.target as HTMLElement;
      if (el) el.style.opacity = '0.4';
    }, 0);
  };

  const handleFieldDragOver = (e: React.DragEvent, targetFieldId: string, targetSectionId: string) => {
    e.preventDefault();
    if (!draggedFieldId || draggedFieldId === targetFieldId) return;
    setScreens(prev => prev.map(screen => {
      if (screen.id !== activeScreenId) return screen;
      const newSections = screen.sections.map(section => ({ ...section, fields: [...section.fields] }));
      let draggedField: FormField | null = null;
      let sourceSectionIndex = -1;
      let targetSectionIndex = -1;
      let sourceFieldIndex = -1;
      let targetFieldIndex = -1;
      newSections.forEach((sec, sIdx) => {
        const fIdx = sec.fields.findIndex(f => f.id === draggedFieldId);
        if (fIdx !== -1) { draggedField = sec.fields[fIdx]; sourceSectionIndex = sIdx; sourceFieldIndex = fIdx; }
        const tIdx = sec.fields.findIndex(f => f.id === targetFieldId);
        if (tIdx !== -1) { targetSectionIndex = sIdx; targetFieldIndex = tIdx; }
      });
      if (draggedField && sourceSectionIndex !== -1 && targetSectionIndex !== -1) {
        newSections[sourceSectionIndex].fields.splice(sourceFieldIndex, 1);
        newSections[targetSectionIndex].fields.splice(targetFieldIndex, 0, draggedField);
        return { ...screen, sections: newSections };
      }
      return screen;
    }));
  };

  const handleFieldDragEnd = (e: React.DragEvent) => {
    const el = e.target as HTMLElement;
    if (el) el.style.opacity = '1';
    setDraggedFieldId(null);
    setDraggedFromSectionId(null);
  };

  const activeScreen = screens.find(s => s.id === activeScreenId);

  const parseTermsText = (text: string) => {
    const parts = text.split(/({|})/);
    let isLink = false;
    return parts.map((part, i) => {
      if (part === '{') { isLink = true; return null; }
      if (part === '}') { isLink = false; return null; }
      if (isLink) return <span key={i} style={{ color: '#2563eb', textDecoration: 'underline', cursor: 'pointer' }}>{part}</span>;
      return <span key={i}>{part}</span>;
    }).filter(Boolean);
  };
  const handleSaveForm = async () => {
    if (isSaving) return;
    setIsSaving(true);
    try {
      const normalizedForm: NormalizedForm = {
        metadata: {
          id: formType || 'custom-form',
          name: formType ? (formType === 'registration' ? 'Registration Form' : 'Team Form') : 'Custom Form',
          status: 'draft',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          authorId: profile?.uid || 'anonymous',
          formType: formType || 'custom'
        },
        structure: {
          screenIds: screens.map(s => s.id),
          screens: {},
          sections: {},
          fields: {}
        }
      };

      screens.forEach(screen => {
        normalizedForm.structure.screens[screen.id] = {
          id: screen.id,
          name: screen.name,
          icon: screen.icon || null,
          sectionIds: screen.sections.map(sec => sec.id)
        };

        screen.sections.forEach(section => {
          normalizedForm.structure.sections[section.id] = {
            id: section.id,
            title: section.title,
            icon: section.icon || null,
            fieldIds: section.fields.map(f => f.id)
          };

          section.fields.forEach(field => {
            // Remove undefined values from field object
            const sanitizedField = Object.fromEntries(
              Object.entries(field).filter(([_, v]) => v !== undefined)
            );
            normalizedForm.structure.fields[field.id] = sanitizedField;
          });
        });
      });

      await formsService.saveForm(normalizedForm);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (error) {
      console.error('Error saving form:', error);
      alert('Failed to save form.');
    } finally {
      setIsSaving(false);
    }
  };


  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {/* Toast Notification */}
      {showToast && (
        <div style={{ 
          position: 'fixed', 
          top: '20px', 
          right: '20px', 
          backgroundColor: '#10b981', 
          color: 'white', 
          padding: '12px 24px', 
          borderRadius: '12px', 
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          animation: 'slideIn 0.3s ease-out'
        }}>
          <div style={{ backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '50%', padding: '4px' }}>
            <Check size={16} strokeWidth={3} />
          </div>
          <span style={{ fontWeight: '600' }}>Form Saved Successfully!</span>
        </div>
      )}

      <style>
        {`
          @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
        `}
      </style>

      {/* Page Header */}
      <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <h1 style={{ fontSize: '1rem', fontWeight: '800', color: formType ? '#6b7280' : '#111827' }}>Form Builder</h1>
          {formType && (
            <>
              <span style={{ color: '#9ca3af', fontSize: '0.9rem' }}>&gt;</span>
              <h1 style={{ fontSize: '1rem', fontWeight: '800', color: '#111827' }}>
                {formType === 'registration' ? 'Registration Form' : formType === 'team' ? 'Team Form' : formType.charAt(0).toUpperCase() + formType.slice(1) + ' Form'}
              </h1>
            </>
          )}
        </div>
        <button className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Plus size={16} /> Create NEW
        </button>
      </div>

      <div style={{ 
        display: 'grid', 
        flex: 1,
        gridTemplateColumns: `${isElementsOpen ? '320px' : '64px'} 1fr ${selectedField ? '320px' : '0px'}`, 
        gap: '24px', 
        minHeight: '75vh',
        maxHeight: '88vh',
        overflowY: 'auto',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        paddingRight: '4px' // Space for scrollbar
      }}>
      {/* Sidebar Elements */}
      <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #e5e7eb', display: 'flex', flexDirection: 'column', transition: 'all 0.3s ease', overflow: 'hidden', minWidth: isElementsOpen ? '320px' : '64px' }}>
        <div style={{ padding: '20px', borderBottom: '1px solid #f3f4f6', display: 'flex', flexDirection: 'column', height: isElementsOpen ? 'auto' : '64px', justifyContent: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: isElementsOpen ? 'space-between' : 'center', marginBottom: isElementsOpen ? '16px' : '0' }}>
            {isElementsOpen && <h3 style={{ ...sectionHeaderStyle, color: '#111827', fontSize: '0.8rem' }}>Form Elements</h3>}
            <button onClick={() => { setIsElementsOpen(!isElementsOpen); if (!isElementsOpen) setSelectedFieldId(null); }} style={toggleBtnStyle}>{isElementsOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}</button>
          </div>
          {isElementsOpen && (
            <div style={{ display: 'flex', borderBottom: '1px solid #f3f4f6', margin: '0 -20px -20px -20px', padding: '0 20px' }}>
              {['BASIC', 'PAYMENTS', 'WIDGETS'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSidebarTab(tab as any)}
                  style={{
                    padding: '12px 12px',
                    border: 'none',
                    background: 'none',
                    fontSize: '0.65rem',
                    fontWeight: '700',
                    color: sidebarTab === tab ? '#111827' : '#9ca3af',
                    position: 'relative',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    textTransform: 'uppercase'
                  }}
                >
                  {tab}
                  {sidebarTab === tab && (
                    <div style={{ position: 'absolute', bottom: 0, left: '12px', right: '12px', height: '2px', backgroundColor: '#f97316' }} />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
        <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
          {ELEMENT_TYPES.filter(cat => {
            if (sidebarTab === 'BASIC') return cat.category !== 'Widgets';
            if (sidebarTab === 'WIDGETS') return cat.category === 'Widgets';
            if (sidebarTab === 'PAYMENTS') return false;
            return true;
          }).map((cat, i) => (
            <div key={i} style={{ marginBottom: isElementsOpen ? '24px' : '8px', padding: isElementsOpen ? '12px' : '8px' }}>
              {isElementsOpen && <h4 style={{ ...sectionHeaderStyle, fontSize: '0.65rem', marginBottom: '12px', paddingLeft: '8px' }}>{cat.category}</h4>}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0px' }}>
                {cat.items.map((item, j) => (
                  <button key={j} onClick={() => handleElementClick(item.type, item.label)} title={!isElementsOpen ? item.label : undefined} style={{ ...ElementBtnStyle, justifyContent: isElementsOpen ? 'flex-start' : 'center', padding: isElementsOpen ? '8px 12px' : '12px 0', borderBottom: isElementsOpen ? '1px solid #f3f4f6' : 'none' }}>
                    <div style={{ minWidth: isElementsOpen ? '32px' : '100%', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b7280' }}>{item.icon}</div>
                    {isElementsOpen && <span style={{ fontSize: '0.875rem', fontWeight: '500', color: '#374151' }}>{item.label}</span>}
                  </button>
                ))}
              </div>
            </div>
          ))}
          {isElementsOpen && sidebarTab === 'PAYMENTS' && (
            <div style={{ padding: '40px 20px', textAlign: 'center', color: '#9ca3af' }}>
              <div style={{ marginBottom: '12px' }}><Shield size={32} opacity={0.5} /></div>
              <p style={{ fontSize: '0.8rem' }}>Payment gateways integration coming soon.</p>
            </div>
          )}
        </div>
      </div>

      {/* Canvas Column */}
      <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #e5e7eb', display: 'grid', gridTemplateRows: '64px 48px 1fr', flex: 1, minWidth: 0, height: '100%', overflow: 'hidden' }}>
        <div style={{ padding: '16px 24px', borderBottom: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><span style={{ fontWeight: '700', fontSize: '0.9rem', color: '#111827' }}>Form Canvas</span></div>
          {isLoading && (
            <div style={{ 
              position: 'absolute', 
              bottom: '-1px', 
              left: 0, 
              width: '100%', 
              height: '2px', 
              backgroundColor: 'transparent',
              overflow: 'hidden'
            }}>
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                style={{ 
                  height: '100%', 
                  backgroundColor: 'var(--primary)',
                  boxShadow: '0 0 8px var(--primary)'
                }}
              />
            </div>
          )}
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={() => { setIsPreviewOpen(true); setPreviewScreenIndex(0); }} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.75rem' }}>
              <Eye size={14} /> Preview
            </button>
            <button 
              onClick={handleSaveForm}
              className="btn btn-primary" 
              disabled={isSaving}
              style={{ padding: '6px 12px', fontSize: '0.75rem', position: 'relative' }}
            >
              {isSaving ? (
                <>
                  <div style={{ 
                    width: '14px', 
                    height: '14px', 
                    border: '2px solid rgba(255,255,255,0.3)', 
                    borderTopColor: 'white', 
                    borderRadius: '50%', 
                    animation: 'spin 1s linear infinite',
                    marginRight: '8px'
                  }} />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={14} /> Save Form
                </>
              )}
            </button>
            <style>
              {`
                @keyframes spin {
                  to { transform: rotate(360deg); }
                }
              `}
            </style>
          </div>
        </div>
        <div style={{ padding: '0 24px', backgroundColor: '#fafafa', borderBottom: '1px solid #f3f4f6', display: 'flex', alignItems: 'center', gap: '8px', overflowX: 'auto' }}>
          {screens.map((screen, index) => (
            <div key={screen.id} draggable onDragStart={(e) => handleDragStart(e, index)} onDragOver={(e) => handleDragOver(e, index)} onDragEnd={handleDragEnd} onMouseEnter={() => setHoveredScreenId(screen.id)} onMouseLeave={() => setHoveredScreenId(null)} style={{ display: 'flex', alignItems: 'center', gap: '0px', cursor: draggedScreenIndex === index ? 'grabbing' : 'grab', opacity: draggedScreenIndex === index ? 0.5 : 1, transition: 'opacity 0.2s', position: 'relative' }}>
              <div 
                onClick={() => { setActiveScreenId(screen.id); setSelectedFieldId(null); }} 
                style={{ 
                  padding: '4px 10px', 
                  paddingRight: (hoveredScreenId === screen.id && screens.length > 1) ? '28px' : '10px', 
                  borderRadius: '999px', 
                  backgroundColor: activeScreenId === screen.id ? 'var(--primary)' : 'white', 
                  color: activeScreenId === screen.id ? 'white' : '#6b7280', 
                  border: '1px solid', 
                  borderColor: activeScreenId === screen.id ? 'var(--primary)' : '#e5e7eb', 
                  fontSize: '0.7rem', 
                  fontWeight: '600', 
                  cursor: draggedScreenIndex === index ? 'grabbing' : 'pointer', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '4px', 
                  transition: 'all 0.2s', 
                  whiteSpace: 'nowrap' 
                }}
              >
                <div 
                  onClick={(e) => { e.stopPropagation(); setActiveIconTarget({ id: screen.id, type: 'screen' }); setIsIconModalOpen(true); }}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                >
                  {screen.icon && LUCIDE_ICONS[screen.icon] ? (
                    React.createElement(LUCIDE_ICONS[screen.icon], { size: 12, opacity: 0.8 })
                  ) : (
                    <MoveHorizontal size={12} style={{ opacity: 0.5 }} />
                  )}
                </div>
                <div style={{ position: 'relative', display: 'inline-grid', alignItems: 'center' }}>
                  <span style={{ 
                    gridArea: '1 / 1', 
                    visibility: 'hidden', 
                    whiteSpace: 'pre', 
                    fontSize: 'inherit', 
                    fontWeight: 'inherit',
                    padding: '0 1px'
                  }}>{screen.name || ' '}</span>
                  <input 
                    value={screen.name} 
                    onChange={(e) => updateScreenName(screen.id, e.target.value)}
                    style={{ 
                      gridArea: '1 / 1',
                      border: 'none', 
                      background: 'none', 
                      color: 'inherit', 
                      fontSize: 'inherit', 
                      fontWeight: 'inherit', 
                      outline: 'none', 
                      width: '100%',
                      textAlign: 'left',
                      padding: 0,
                      margin: 0,
                      cursor: 'pointer'
                    }} 
                  />
                </div>
              </div>
              {hoveredScreenId === screen.id && screens.length > 1 && (<button onClick={(e) => removeScreen(e, screen.id)} style={{ position: 'absolute', right: '6px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: activeScreenId === screen.id ? 'white' : '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2px' }}><X size={14} strokeWidth={3} /></button>)}
            </div>
          ))}
          <button onClick={addScreen} style={{ padding: '6px 12px', color: 'var(--primary)', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: '600' }}><PlusSquare size={16} /> Add Screen</button>
        </div>
        <div onClick={() => setSelectedFieldId(null)} style={{ height: '100%', padding: '32px 20px', overflowY: 'auto', backgroundColor: '#f9fafb' }}>
          <div style={{ maxWidth: '1200px', width: '95%', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {activeScreen?.sections.map((section) => (
              <div key={section.id} style={{ backgroundColor: 'white', borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                <div style={{ padding: '12px 20px', borderBottom: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fafafa', borderTopLeftRadius: '12px', borderTopRightRadius: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div 
                      onClick={() => { setActiveIconTarget({ id: section.id, type: 'section' }); setIsIconModalOpen(true); }}
                      style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4px', borderRadius: '4px', backgroundColor: '#f3f4f6', transition: 'all 0.2s' }}
                    >
                      {section.icon && LUCIDE_ICONS[section.icon] ? (
                        React.createElement(LUCIDE_ICONS[section.icon], { size: 18, color: "var(--primary)" })
                      ) : (
                        <Layout size={18} color="#9ca3af" />
                      )}
                    </div>
                    <input 
                      type="text" 
                      value={section.title} 
                      onChange={(e) => updateSectionTitle(section.id, e.target.value)}
                      style={{ border: 'none', background: 'none', fontWeight: '700', fontSize: '0.9rem', color: '#374151', outline: 'none', width: 'auto' }} 
                    />
                  </div>
                  <button onClick={() => removeSection(activeScreenId, section.id)} style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}><Trash2 size={16} /></button>
                </div>
                <div style={{ padding: '20px', display: 'flex', flexWrap: 'wrap', gap: '16px 0' }}>
                  {section.fields.length > 0 ? (
                    section.fields.map(field => (
                      <div key={field.id} draggable onDragStart={(e) => handleFieldDragStart(e, field.id, section.id)} onDragOver={(e) => handleFieldDragOver(e, field.id, section.id)} onDragEnd={handleFieldDragEnd} onClick={(e) => { e.stopPropagation(); setSelectedFieldId(field.id); setIsElementsOpen(false); }} title={field.hoverText} style={{ position: 'relative', width: (field.shrink && !field.moveToNewLine) ? '50%' : '100%', display: 'block', cursor: draggedFieldId === field.id ? 'grabbing' : 'grab', opacity: field.hideField ? 0.4 : (field.readOnly ? 0.8 : 1), clear: field.moveToNewLine ? 'both' : 'none', padding: '0 8px' }}>
                        <div style={{ ...FieldRowStyle, borderColor: selectedField?.id === field.id ? 'var(--primary)' : '#f3f4f6', boxShadow: selectedField?.id === field.id ? '0 0 0 2px rgba(116, 153, 39, 0.1)' : 'none', paddingLeft: selectedField?.id === field.id ? '12px' : '24px', paddingRight: '12px', backgroundColor: selectedField?.id === field.id ? '#f0fdf4' : '#f9fafb', transition: 'all 0.2s ease' }}>
                          {selectedField?.id === field.id && <GripVertical size={16} color="#9ca3af" style={{ marginRight: '8px' }} />}
                          <div style={{ flex: 1, display: 'flex', flexDirection: field.alignment === 'top' ? 'column' : field.alignment === 'right' ? 'row-reverse' : 'row', alignItems: field.alignment === 'top' ? 'stretch' : (field.verticalAlign === 'middle' ? 'center' : field.verticalAlign === 'bottom' ? 'flex-end' : 'flex-start'), gap: '20px', textAlign: field.alignment === 'right' ? 'right' : field.alignment === 'center' ? 'center' : 'left' }}>
                            {field.type === 'heading' && field.image && (
                              <div style={{ width: `${field.imageWidth || 70}px`, flexShrink: 0 }}>
                                <img src={field.image} alt={field.imageAlt} style={{ width: '100%', height: 'auto', borderRadius: '4px' }} />
                              </div>
                            )}
                            <div style={{ flex: 1, width: '100%' }}>
                              {field.type === 'heading' ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: field.alignment === 'right' ? 'flex-end' : 'flex-start' }}>
                                    {renderLabelIcon(field)}
                                    <textarea 
                                      value={field.label} 
                                      onChange={(e) => updateField(field.id, { label: e.target.value })} 
                                      rows={1}
                                      onInput={(e) => {
                                        e.currentTarget.style.height = 'auto';
                                        e.currentTarget.style.height = e.currentTarget.scrollHeight + 'px';
                                      }}
                                      style={{ 
                                        ...HeadingInputStyle, 
                                        fontSize: field.size === 'large' ? '2rem' : field.size === 'small' ? '1.1rem' : '1.5rem', 
                                        pointerEvents: 'auto',
                                        resize: 'none',
                                        height: 'auto',
                                        minHeight: '1.2em',
                                        overflow: 'hidden',
                                        display: 'block'
                                      }} 
                                    />
                                  </div>
                                  <textarea 
                                    value={field.subheader} 
                                    onChange={(e) => updateField(field.id, { subheader: e.target.value })} 
                                    rows={1}
                                    onInput={(e) => {
                                      e.currentTarget.style.height = 'auto';
                                      e.currentTarget.style.height = e.currentTarget.scrollHeight + 'px';
                                    }}
                                    style={{ 
                                      ...SubheaderInputStyle, 
                                      pointerEvents: 'auto',
                                      resize: 'none',
                                      height: 'auto',
                                      minHeight: '1.2em',
                                      overflow: 'hidden',
                                      display: 'block'
                                    }} 
                                  />
                                </div>
                              ) : field.type === 'star' ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    {renderLabelIcon(field)}
                                    <input value={field.label} onChange={(e) => updateField(field.id, { label: e.target.value })} size={(field.label || '').length || 1} style={{ ...SubheaderInputStyle, color: '#374151', fontWeight: '600', fontSize: '1rem', pointerEvents: 'auto', width: 'auto', minWidth: '10px' }} />
                                    {field.required && <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '700', marginLeft: '2px', position: 'relative', top: '-4px' }}>*</span>}
                                  </div>
                                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                    {Array.from({ length: field.ratingAmount || 5 }).map((_, i) => {
                                      const IconComp = field.ratingIcon === 'heart' ? Heart : field.ratingIcon === 'lightbulb' ? Lightbulb : field.ratingIcon === 'zap' ? Zap : field.ratingIcon === 'flag' ? Flag : field.ratingIcon === 'shield' ? Shield : field.ratingIcon === 'plus' ? PlusCircle : Star;
                                      return <IconComp key={i} size={32} color="#e5e7eb" strokeWidth={1.5} />;
                                    })}
                                  </div>
                                  <input value={field.subheader} onChange={(e) => updateField(field.id, { subheader: e.target.value })} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} />
                                </div>
                              ) : field.type === 'scale' ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    {renderLabelIcon(field)}
                                    <input value={field.label} onChange={(e) => updateField(field.id, { label: e.target.value })} size={(field.label || '').length || 1} style={{ ...SubheaderInputStyle, color: '#374151', fontWeight: '600', fontSize: '1rem', pointerEvents: 'auto', width: 'auto', minWidth: '10px' }} />
                                    {field.required && <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '700', marginLeft: '2px', position: 'relative', top: '-4px' }}>*</span>}
                                  </div>
                                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                    {(() => {
                                      const start = field.lowestRatingValue || 1;
                                      const end = field.highestRatingValue || 5;
                                      const items = [];
                                      for (let i = start; i <= end; i++) {
                                        items.push(
                                          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                                            <div style={{ width: '42px', height: '42px', borderRadius: '50%', border: '1px solid #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', color: '#64748b', backgroundColor: 'white' }}>{i}</div>
                                            {i === start && <span style={{ fontSize: '0.75rem', color: '#6b7280', fontWeight: '500' }}>{field.lowestRatingText || 'Worst'}</span>}
                                            {i === end && <span style={{ fontSize: '0.75rem', color: '#6b7280', fontWeight: '500' }}>{field.highestRatingText || 'Best'}</span>}
                                          </div>
                                        );
                                      }
                                      return items;
                                    })()}
                                  </div>
                                </div>
                              ) : field.type === 'terms' ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                  {field.showLabel && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                      {renderLabelIcon(field)}
                                      <input value={field.label} onChange={(e) => updateField(field.id, { label: e.target.value })} size={(field.label || '').length || 1} style={{ ...SubheaderInputStyle, color: '#374151', fontWeight: '600', fontSize: '1rem', pointerEvents: 'auto', width: 'auto', minWidth: '10px' }} />
                                      {field.required && <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '700', marginLeft: '2px', position: 'relative', top: '-4px' }}>*</span>}
                                    </div>
                                  )}
                                  <div style={{ display: 'flex', justifyContent: field.widgetAlignment === 'center' ? 'center' : field.widgetAlignment === 'right' ? 'flex-end' : 'flex-start', width: '100%' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%', maxWidth: field.width ? `${field.width}px` : '580px', height: field.height ? `${field.height}px` : '50px' }}>
                                      <div style={{ width: '22px', height: '22px', border: '2px solid #374151', borderRadius: '4px', backgroundColor: 'white', flexShrink: 0 }} />
                                      <div style={{ fontSize: '0.95rem', color: '#374151', fontWeight: '500' }}>
                                        {parseTermsText(field.placeholder)}
                                        {field.required && <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '700', marginLeft: '2px', position: 'relative', top: '-4px' }}>*</span>}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ) : field.type === 'image' ? (
                                <div style={{ display: 'flex', justifyContent: field.imageAlign === 'center' ? 'center' : field.imageAlign === 'right' ? 'flex-end' : 'flex-start', width: '100%' }}>
                                  <div style={{ width: `${field.imageWidth}px`, height: `${field.imageHeight}px`, backgroundColor: '#f1f5f9', border: '1px solid #e2e8f0', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                                    {field.image ? (
                                      <img src={field.image} alt={field.imageAlt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    ) : (
                                      <div style={{ padding: '24px', backgroundColor: '#e2e8f0', borderRadius: '8px' }}><ImageIcon size={48} color="#94a3b8" /></div>
                                    )}
                                  </div>
                                </div>
                              ) : field.type === 'file' ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    {renderLabelIcon(field)}
                                    <input value={field.label} onChange={(e) => updateField(field.id, { label: e.target.value })} size={(field.label || '').length || 1} style={{ ...SubheaderInputStyle, color: '#374151', fontWeight: '600', fontSize: '1rem', pointerEvents: 'auto', width: 'auto', minWidth: '10px' }} />
                                    {field.required && <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '700', marginLeft: '2px', position: 'relative', top: '-4px' }}>*</span>}
                                  </div>
                                  <div style={{ border: '2px dashed #d1d5db', borderRadius: '8px', padding: '32px', backgroundColor: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                                    <CloudUpload size={48} color="#94a3b8" />
                                    <div style={{ textAlign: 'center' }}>
                                      <div style={{ fontWeight: '700', fontSize: '1.1rem', color: '#1f2937' }}>{field.buttonText || 'Browse Files'}</div>
                                      <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Drag and drop files here</div>
                                    </div>
                                  </div>
                                  <input value={field.subheader} onChange={(e) => updateField(field.id, { subheader: e.target.value })} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} />
                                </div>
                              ) : field.type === 'submit' ? (
                                <div style={{ display: 'flex', justifyContent: field.alignment === 'center' ? 'center' : field.alignment === 'right' ? 'flex-end' : 'flex-start', alignItems: 'center', gap: '16px', width: '100%' }}>
                                  <button style={{ 
                                    padding: field.size === 'large' ? '14px 40px' : field.size === 'small' ? '8px 20px' : '10px 32px',
                                    fontSize: field.size === 'large' ? '1.1rem' : field.size === 'small' ? '0.8rem' : '0.95rem',
                                    backgroundColor: 'var(--primary)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '8px',
                                    fontWeight: '700',
                                    cursor: 'pointer',
                                    boxShadow: '0 4px 6px -1px rgba(116, 153, 39, 0.2)'
                                  }}>{field.buttonText || 'Submit'}</button>
                                  {field.showResetButton && (
                                    <button style={{ padding: '10px 24px', backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px', color: '#6b7280', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}><RotateCcw size={16} /> {field.resetButtonText || 'Clear'}</button>
                                  )}
                                  {field.showPrintButton && (
                                    <button style={{ padding: '10px 24px', backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px', color: '#6b7280', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}><Printer size={16} /> {field.printButtonText || 'Print'}</button>
                                  )}
                                </div>
                              ) : field.type === 'time' ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    {renderLabelIcon(field)}
                                    <input value={field.label} onChange={(e) => updateField(field.id, { label: e.target.value })} size={(field.label || '').length || 1} style={{ ...SubheaderInputStyle, color: '#374151', fontWeight: '600', fontSize: '1rem', pointerEvents: 'auto', width: 'auto', minWidth: '10px' }} />
                                    {field.required && <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '700', marginLeft: '2px', position: 'relative', top: '-4px' }}>*</span>}
                                  </div>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                      <div style={{ width: '100px' }}><input disabled placeholder={field.placeholder || 'HH : MM'} style={DummyInputStyle} /></div>
                                      {field.timeFormat === 'AM/PM' && (
                                        <div style={{ width: '80px', position: 'relative' }}>
                                          <select disabled style={{ ...DummyInputStyle, paddingRight: '24px' }}><option>{field.limitTimePeriod === 'PM ONLY' ? 'PM' : 'AM'}</option></select>
                                          <ChevronDown size={14} style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                                        </div>
                                      )}
                                    </div>
                                    {field.timeRange && (
                                      <>
                                        <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>{field.untilText || 'Until'}</span>
                                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                          <div style={{ width: '100px' }}><input disabled placeholder={field.placeholder || 'HH : MM'} style={DummyInputStyle} /></div>
                                          {field.timeFormat === 'AM/PM' && (
                                            <div style={{ width: '80px', position: 'relative' }}>
                                              <select disabled style={{ ...DummyInputStyle, paddingRight: '24px' }}><option>{field.limitTimePeriod === 'AM ONLY' ? 'AM' : 'PM'}</option></select>
                                              <ChevronDown size={14} style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                                            </div>
                                          )}
                                        </div>
                                      </>
                                    )}
                                  </div>
                                  <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{field.subheader}</div>
                                </div>
                              ) : field.type === 'spinner' ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    {renderLabelIcon(field)}
                                    <input value={field.label} onChange={(e) => updateField(field.id, { label: e.target.value })} size={(field.label || '').length || 1} style={{ ...SubheaderInputStyle, color: '#374151', fontWeight: '600', fontSize: '1rem', pointerEvents: 'auto', width: 'auto', minWidth: '10px' }} />
                                    {field.required && <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '700', marginLeft: '2px', position: 'relative', top: '-4px' }}>*</span>}
                                  </div>
                                  <div style={{ display: 'flex', alignItems: 'stretch', width: field.dynamicWidth ? '100%' : `${field.width}px`, border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden', backgroundColor: 'white' }}>
                                    <button style={{ padding: '10px 16px', backgroundColor: '#f9fafb', border: 'none', color: '#6b7280', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRight: '1px solid #f3f4f6' }}><Minus size={16} /></button>
                                    <input disabled value={field.defaultValue || ''} placeholder={field.placeholder || 'e.g., 23'} style={{ ...DummyInputStyle, border: 'none', textAlign: 'center', padding: '10px' }} />
                                    <button style={{ padding: '10px 16px', backgroundColor: '#f9fafb', border: 'none', color: '#6b7280', display: 'flex', alignItems: 'center', justifyContent: 'center', borderLeft: '1px solid #f3f4f6' }}><Plus size={16} /></button>
                                  </div>
                                  <input value={field.subheader} onChange={(e) => updateField(field.id, { subheader: e.target.value })} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} />
                                </div>
                              ) : field.type === 'fullname' ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    {renderLabelIcon(field)}
                                    <input value={field.label} onChange={(e) => updateField(field.id, { label: e.target.value })} size={(field.label || '').length || 1} style={{ ...SubheaderInputStyle, color: '#374151', fontWeight: '600', fontSize: '1rem', pointerEvents: 'auto', width: 'auto', minWidth: '10px' }} />
                                    {field.required && <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '700', marginLeft: '2px', position: 'relative', top: '-4px' }}>*</span>}
                                  </div>
                                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                                    {field.showPrefix && (
                                      <div style={{ width: '80px' }}>
                                        {field.prefixType === 'dropdown' ? (
                                          <select disabled style={DummyInputStyle}><option>{field.placeholders?.[0] || field.prefixChoices?.split('|')[0] || 'Mr.'}</option></select>
                                        ) : (
                                          <input disabled placeholder={field.placeholders?.[0]} style={DummyInputStyle} />
                                        )}
                                        <input value={field.prefixLabel} onChange={(e) => updateField(field.id, { prefixLabel: e.target.value })} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} />
                                      </div>
                                    )}
                                    <div style={{ flex: 1, minWidth: '120px' }}>
                                      <input disabled placeholder={field.placeholders?.[1]} style={DummyInputStyle} />
                                      <input value={field.subLabel1} onChange={(e) => updateField(field.id, { subLabel1: e.target.value })} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} />
                                    </div>
                                    {field.showMiddleName && (
                                      <div style={{ flex: 1, minWidth: '120px' }}>
                                        <input disabled placeholder={field.placeholders?.[2]} style={DummyInputStyle} />
                                        <input value={field.middleNameLabel} onChange={(e) => updateField(field.id, { middleNameLabel: e.target.value })} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} />
                                      </div>
                                    )}
                                    <div style={{ flex: 1, minWidth: '120px' }}>
                                      <input disabled placeholder={field.placeholders?.[3]} style={DummyInputStyle} />
                                      <input value={field.subLabel2} onChange={(e) => updateField(field.id, { subLabel2: e.target.value })} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} />
                                    </div>
                                    {field.showSuffix && (
                                      <div style={{ width: '80px' }}>
                                        <input disabled style={DummyInputStyle} />
                                        <input value={field.suffixLabel} onChange={(e) => updateField(field.id, { suffixLabel: e.target.value })} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} />
                                      </div>
                                    )}
                                  </div>
                                </div>
                              ) : field.type === 'email' ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', width: '100%' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                      {renderLabelIcon(field)}
                                      <input value={field.label} onChange={(e) => updateField(field.id, { label: e.target.value })} size={(field.label || '').length || 1} style={{ ...SubheaderInputStyle, color: '#374151', fontWeight: '600', pointerEvents: 'auto', width: 'auto', minWidth: '10px' }} />
                                      {field.required && <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '700', marginLeft: '2px', position: 'relative', top: '-4px' }}>*</span>}
                                    </div>
                                    <input disabled placeholder={field.placeholder} style={DummyInputStyle} />
                                    <input value={field.subheader} onChange={(e) => updateField(field.id, { subheader: e.target.value })} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} />
                                  </div>
                                  {field.confirmationField && (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', borderTop: '1px dashed #e5e7eb', paddingTop: '8px' }}>
                                      <div style={{ fontSize: '0.75rem', fontWeight: '600', color: '#6b7280' }}>Confirm Email</div>
                                      <input disabled placeholder="Confirm Email" style={DummyInputStyle} />
                                    </div>
                                  )}
                                </div>
                              ) : field.type === 'address' ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    {renderLabelIcon(field)}
                                    <input value={field.label} onChange={(e) => updateField(field.id, { label: e.target.value })} size={(field.label || '').length || 1} style={{ ...SubheaderInputStyle, color: '#374151', fontWeight: '600', pointerEvents: 'auto', width: 'auto', minWidth: '10px' }} />
                                    {field.required && <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '700', marginLeft: '2px', position: 'relative', top: '-4px' }}>*</span>}
                                  </div>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    {field.showAddressFields?.includes('Street Address') && (
                                      <div><input disabled style={DummyInputStyle} /><input value={field.subLabels?.[0]} onChange={(e) => { const nsl = [...(field.subLabels || [])]; nsl[0] = e.target.value; updateField(field.id, { subLabels: nsl }); }} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} /></div>
                                    )}
                                    {field.showAddressFields?.includes('Street Address 2') && (
                                      <div><input disabled style={DummyInputStyle} /><input value={field.subLabels?.[1]} onChange={(e) => { const nsl = [...(field.subLabels || [])]; nsl[1] = e.target.value; updateField(field.id, { subLabels: nsl }); }} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} /></div>
                                    )}
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                      {field.showAddressFields?.includes('City') && (
                                        <div><input disabled style={DummyInputStyle} /><input value={field.subLabels?.[2]} onChange={(e) => { const nsl = [...(field.subLabels || [])]; nsl[2] = e.target.value; updateField(field.id, { subLabels: nsl }); }} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} /></div>
                                      )}
                                      {field.showAddressFields?.includes('State') && (
                                        <div>
                                          {field.stateOptionType === 'dropdown' ? (
                                            <select disabled style={DummyInputStyle}><option>Select State</option></select>
                                          ) : (
                                            <input disabled style={DummyInputStyle} />
                                          )}
                                          <input value={field.subLabels?.[3]} onChange={(e) => { const nsl = [...(field.subLabels || [])]; nsl[3] = e.target.value; updateField(field.id, { subLabels: nsl }); }} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} />
                                        </div>
                                      )}
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                      {field.showAddressFields?.includes('Postal/Zip Code') && (
                                        <div><input disabled style={DummyInputStyle} /><input value={field.subLabels?.[4]} onChange={(e) => { const nsl = [...(field.subLabels || [])]; nsl[4] = e.target.value; updateField(field.id, { subLabels: nsl }); }} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} /></div>
                                      )}
                                      {field.showAddressFields?.includes('Country') && (
                                        <div>
                                          <select disabled style={DummyInputStyle}><option>{field.defaultCountry || 'Select Country'}</option></select>
                                          <input value={field.subLabels?.[5]} onChange={(e) => { const nsl = [...(field.subLabels || [])]; nsl[5] = e.target.value; updateField(field.id, { subLabels: nsl }); }} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} />
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              ) : field.type === 'tel' ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    {renderLabelIcon(field)}
                                    <input value={field.label} onChange={(e) => updateField(field.id, { label: e.target.value })} size={(field.label || '').length || 1} style={{ ...SubheaderInputStyle, color: '#374151', fontWeight: '600', pointerEvents: 'auto', width: 'auto', minWidth: '10px' }} />
                                    {field.required && <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '700', marginLeft: '2px', position: 'relative', top: '-4px' }}>*</span>}
                                  </div>
                                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                    {field.showCountryCode && <div style={{ width: '60px' }}><input disabled value="+1" style={DummyInputStyle} /></div>}
                                    <div style={{ flex: 1 }}><input disabled placeholder={field.placeholder} style={DummyInputStyle} /></div>
                                  </div>
                                  <input value={field.subheader} onChange={(e) => updateField(field.id, { subheader: e.target.value })} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} />
                                </div>
                              ) : field.type === 'date' ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    {renderLabelIcon(field)}
                                    <input value={field.label} onChange={(e) => updateField(field.id, { label: e.target.value })} size={(field.label || '').length || 1} style={{ ...SubheaderInputStyle, color: '#374151', fontWeight: '600', pointerEvents: 'auto', width: 'auto', minWidth: '10px' }} />
                                    {field.required && <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '700', marginLeft: '2px', position: 'relative', top: '-4px' }}>*</span>}
                                  </div>
                                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                    <div style={{ flex: 2, position: 'relative' }}>
                                      <input disabled placeholder={field.placeholder} style={DummyInputStyle} />
                                      <Calendar size={14} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                                    </div>
                                    {field.showTimeField && (
                                      <>
                                        <div style={{ flex: 1 }}><input disabled placeholder="HH : MM" style={DummyInputStyle} /></div>
                                        <div style={{ width: '70px', position: 'relative' }}>
                                          <select disabled style={{ ...DummyInputStyle, paddingRight: '24px' }}><option>AM</option></select>
                                          <ChevronDown size={14} style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                                        </div>
                                      </>
                                    )}
                                  </div>
                                  <div style={{ display: 'flex', gap: '12px' }}>
                                    <div style={{ flex: 2 }}><input value={field.subheader} onChange={(e) => updateField(field.id, { subheader: e.target.value })} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} /></div>
                                    {field.showTimeField && <div style={{ flex: 1.5 }}><span style={{ ...SmallSubLabelStyle, pointerEvents: 'none', display: 'block' }}>Hour Minutes</span></div>}
                                  </div>
                                </div>
                              ) : field.type === 'dropdown' ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    {renderLabelIcon(field)}
                                    <input value={field.label} onChange={(e) => updateField(field.id, { label: e.target.value })} size={(field.label || '').length || 1} style={{ ...SubheaderInputStyle, color: '#374151', fontWeight: '600', fontSize: '1rem', pointerEvents: 'auto', width: 'auto', minWidth: '10px' }} />
                                    {field.required && <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '700', marginLeft: '2px', position: 'relative', top: '-4px' }}>*</span>}
                                  </div>
                                  <div style={{ position: 'relative' }}>
                                    {field.multipleSelections && (field.visibleOptions || 1) > 1 ? (
                                      <div style={{ ...DummyInputStyle, height: 'auto', padding: '4px' }}>
                                        {field.options?.split('\n').slice(0, field.visibleOptions).map((opt, idx) => (
                                          <div key={idx} style={{ padding: '4px 8px', backgroundColor: '#f3f4f6', borderRadius: '4px', marginBottom: '4px', fontSize: '0.8rem', color: '#374151' }}>{opt}</div>
                                        ))}
                                      </div>
                                    ) : (
                                      <>
                                        <select disabled style={{ ...DummyInputStyle, paddingRight: '32px' }}><option>{field.defaultValue || field.placeholder || 'Please Select'}</option></select>
                                        <ChevronDown size={16} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                                      </>
                                    )}
                                  </div>
                                  <button onClick={(e) => { e.stopPropagation(); setSelectedFieldId(field.id); setSelectedTab('OPTIONS'); }} style={{ color: 'var(--primary)', border: 'none', background: 'none', fontSize: '0.75rem', fontWeight: '600', textAlign: 'left', cursor: 'pointer', textDecoration: 'underline', padding: 0 }}>Edit Options</button>
                                  <input value={field.subheader} onChange={(e) => updateField(field.id, { subheader: e.target.value })} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} />
                                </div>
                              ) : field.type === 'radio' || field.type === 'checkbox' ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    {renderLabelIcon(field)}
                                    <input value={field.label} onChange={(e) => updateField(field.id, { label: e.target.value })} size={(field.label || '').length || 1} style={{ ...SubheaderInputStyle, color: '#374151', fontWeight: '600', fontSize: '1rem', pointerEvents: 'auto', width: 'auto', minWidth: '10px' }} />
                                    {field.required && <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '700', marginLeft: '2px', position: 'relative', top: '-4px' }}>*</span>}
                                  </div>
                                  <div style={{ display: 'flex', flexDirection: field.spreadToColumns ? 'row' : 'column', flexWrap: 'wrap', gap: field.spreadToColumns ? '16px' : '8px' }}>
                                    {field.options?.split('\n').map((opt, idx) => (
                                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        {field.type === 'radio' ? (
                                          <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '1px solid #d1d5db', backgroundColor: field.defaultValue === opt ? 'var(--primary)' : 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{field.defaultValue === opt && <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'white' }} />}</div>
                                        ) : (
                                          <div style={{ width: '20px', height: '20px', borderRadius: '4px', border: '1px solid #d1d5db', backgroundColor: field.defaultCheckboxes?.includes(opt) ? 'var(--primary)' : 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{field.defaultCheckboxes?.includes(opt) && <CheckSquare size={14} color="white" />}</div>
                                        )}
                                        <span style={{ fontSize: '0.875rem', color: '#374151' }}>{opt}</span>
                                      </div>
                                    ))}
                                    {field.showOtherOption && (
                                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <div style={{ width: '20px', height: '20px', borderRadius: field.type === 'radio' ? '50%' : '4px', border: '1px solid #d1d5db', backgroundColor: 'white' }} />
                                        <span style={{ fontSize: '0.875rem', color: '#374151' }}>{field.otherOptionText || 'Other'}</span>
                                      </div>
                                    )}
                                  </div>
                                  <button onClick={(e) => { e.stopPropagation(); setSelectedFieldId(field.id); setSelectedTab('OPTIONS'); }} style={{ color: 'var(--primary)', border: 'none', background: 'none', fontSize: '0.75rem', fontWeight: '600', textAlign: 'left', cursor: 'pointer', textDecoration: 'underline', padding: 0 }}>Add Option</button>
                                  <input value={field.subheader} onChange={(e) => updateField(field.id, { subheader: e.target.value })} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} />
                                </div>
                               ) : field.type === 'checklist' ? (
                                 <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
                                   <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                     {renderLabelIcon(field)}
                                     <input value={field.label} onChange={(e) => updateField(field.id, { label: e.target.value })} size={(field.label || '').length || 1} style={{ ...SubheaderInputStyle, color: '#374151', fontWeight: '600', fontSize: '1rem', pointerEvents: 'auto', width: 'auto', minWidth: '10px' }} />
                                     {field.required && <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '700', marginLeft: '2px', position: 'relative', top: '-4px' }}>*</span>}
                                   </div>
                                   <div style={{ display: 'flex', flexDirection: 'column', width: '100%', maxWidth: field.width ? `${field.width}px` : '310px', border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden', backgroundColor: 'white' }}>
                                     {field.options?.split('\n').map((opt, idx) => (
                                       <div key={idx} style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: idx === (field.options?.split('\n').length || 0) - 1 && !field.showOtherField ? 'none' : '1px solid #f3f4f6' }}>
                                         <div style={{ width: '18px', height: '18px', border: '1px solid #cbd5e1', borderRadius: '4px', backgroundColor: 'white' }} />
                                         <span style={{ fontSize: '0.9rem', color: '#374151' }}>{opt}</span>
                                       </div>
                                     ))}
                                     {field.showOtherField && (
                                       <div style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                         <div style={{ width: '18px', height: '18px', border: '1px solid #cbd5e1', borderRadius: '4px', backgroundColor: 'white' }} />
                                         <span style={{ fontSize: '0.9rem', color: '#6b7280' }}>{field.otherOptionText || 'Other'}</span>
                                       </div>
                                     )}
                                   </div>
                                   <input value={field.subheader} onChange={(e) => updateField(field.id, { subheader: e.target.value })} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} />
                                 </div>
                               ) : field.type === 'switch' ? (
                                 <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                   <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                     {renderLabelIcon(field)}
                                     <input value={field.label} onChange={(e) => updateField(field.id, { label: e.target.value })} size={(field.label || '').length || 1} style={{ ...SubheaderInputStyle, color: '#374151', fontWeight: '600', fontSize: '1rem', pointerEvents: 'auto', width: 'auto', minWidth: '10px' }} />
                                     {field.required && <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '700', marginLeft: '2px', position: 'relative', top: '-4px' }}>*</span>}
                                   </div>
                                   <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                      <div style={{ 
                                        width: '44px', 
                                        height: '24px', 
                                        backgroundColor: '#e2e8f0', 
                                        borderRadius: '12px', 
                                        position: 'relative',
                                        cursor: 'default',
                                        transition: 'all 0.3s ease'
                                      }}>
                                        <div style={{ 
                                          position: 'absolute', 
                                          top: '2px', 
                                          left: '2px', 
                                          width: '20px', 
                                          height: '20px', 
                                          backgroundColor: 'white', 
                                          borderRadius: '50%',
                                          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                                          transition: 'all 0.3s ease'
                                        }} />
                                      </div>
                                      <span style={{ fontSize: '0.9rem', color: '#64748b', fontWeight: '500' }}>
                                        {field.options?.split('\n')[1] || 'OFF'}
                                      </span>
                                   </div>
                                   <input value={field.subheader} onChange={(e) => updateField(field.id, { subheader: e.target.value })} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} />
                                 </div>
                               ) : field.type === 'dynamic_dropdown' ? (
                                 <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: field.alignment === 'center' ? 'center' : field.alignment === 'right' ? 'flex-end' : 'flex-start' }}>
                                   {field.showLabel !== false && (
                                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', width: '100%', justifyContent: field.alignment === 'center' ? 'center' : field.alignment === 'right' ? 'flex-end' : 'flex-start' }}>
                                        {renderLabelIcon(field)}
                                        <input value={field.label} onChange={(e) => updateField(field.id, { label: e.target.value })} style={{ ...SubheaderInputStyle, color: '#374151', fontWeight: '600', fontSize: '1rem', pointerEvents: 'auto', textAlign: field.alignment === 'center' ? 'center' : field.alignment === 'right' ? 'right' : 'left', width: 'auto' }} />
                                        {field.required && <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '700', marginLeft: '2px', position: 'relative', top: '-4px' }}>*</span>}
                                      </div>
                                    )}
                                   <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', maxWidth: field.width ? `${field.width}px` : '400px' }}>
                                     <div style={{ position: 'relative' }}>
                                       <div style={{ ...DummyInputStyle, height: field.height ? `${field.height}px` : '50px', display: 'flex', alignItems: 'center', padding: '0 16px', backgroundColor: 'white', color: '#374151', borderRadius: '4px', border: '1px solid #d1d5db' }}>Group A</div>
                                       <ChevronDown size={16} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                                     </div>
                                     <div style={{ position: 'relative' }}>
                                       <div style={{ ...DummyInputStyle, height: field.height ? `${field.height}px` : '50px', display: 'flex', alignItems: 'center', padding: '0 16px', backgroundColor: 'white', color: '#374151', borderRadius: '4px', border: '1px solid #d1d5db' }}>Option A1</div>
                                       <ChevronDown size={16} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                                     </div>
                                   </div>
                                 </div>
                               ) : field.type === 'text' || field.type === 'textarea' || field.type === 'number' ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    {renderLabelIcon(field)}
                                    <input value={field.label} onChange={(e) => updateField(field.id, { label: e.target.value })} size={(field.label || '').length || 1} style={{ ...SubheaderInputStyle, color: '#374151', fontWeight: '600', fontSize: '1rem', pointerEvents: 'auto', width: 'auto', minWidth: '10px' }} />
                                    {field.required && <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '700', marginLeft: '2px', position: 'relative', top: '-4px' }}>*</span>}
                                  </div>
                                  {field.type === 'text' || field.type === 'number' ? (
                                    <input disabled value={field.defaultValue} placeholder={field.placeholder} style={{ ...DummyInputStyle, width: (field.type === 'number' && !field.dynamicWidth) ? `${field.width}px` : '100%' }} />
                                  ) : (
                                    <textarea disabled placeholder={field.placeholder} style={{ ...DummyInputStyle, height: `${field.height || 163}px`, resize: 'none' }}>{field.defaultValue}</textarea>
                                  )}
                                  <input value={field.subheader} onChange={(e) => updateField(field.id, { subheader: e.target.value })} style={{ ...SmallSubLabelStyle, pointerEvents: 'auto' }} />
                                </div>
                              ) : (
                                <>
                                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: '#6b7280', marginBottom: '4px' }}>
                                    {field.label} {field.required && <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '700', marginLeft: '2px', position: 'relative', top: '-4px' }}>*</span>}
                                  </label>
                                  <input disabled placeholder={field.placeholder} style={DummyInputStyle} />
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        {selectedField?.id === field.id && (
                          <div style={{ position: 'absolute', right: '-48px', top: '0', display: 'flex', flexDirection: 'column', gap: '8px', zIndex: 10 }}>
                            {(field.type === 'terms' || field.type === 'checklist' || field.type === 'dynamic_dropdown') && (
                              <button 
                                onClick={() => setIsWidgetModalOpen(true)} 
                                style={{ ...ActionButtonStyle, backgroundColor: '#333b4a' }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                              >
                                <Wand2 size={18} color="white" />
                              </button>
                            )}
                            <button 
                              onClick={() => setSelectedFieldId(field.id)} 
                              style={{ ...ActionButtonStyle, backgroundColor: '#333b4a' }}
                              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            >
                              <Settings size={18} color="white" />
                            </button>
                            <button 
                              onClick={(e) => { e.stopPropagation(); deleteField(field.id); }} 
                              style={{ ...ActionButtonStyle, backgroundColor: '#ef4444' }}
                              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            >
                              <Trash2 size={18} color="white" />
                            </button>
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div style={{ width: '100%', padding: '40px 20px', backgroundColor: '#f5f7ff', borderRadius: '12px', border: '2px dashed #e0e7ff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', color: '#6366f1' }}>
                      <Move size={24} /><p style={{ fontSize: '0.875rem', fontWeight: '500', opacity: 0.8 }}>Drag your first element here from left</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
            <button onClick={() => addSection(activeScreenId)} style={{ padding: '20px', border: '2px dashed #e5e7eb', borderRadius: '12px', color: '#9ca3af', fontSize: '0.875rem', fontWeight: '600', cursor: 'pointer', backgroundColor: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}><PlusSquare size={20} /> Add New Section</button>
          </div>
        </div>
      </div>

      {/* Properties Sidebar */}
      <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #e5e7eb', width: selectedField ? '320px' : '0px', opacity: selectedField ? 1 : 0, visibility: selectedField ? 'visible' : 'hidden', transition: 'all 0.3s ease', display: 'flex', flexDirection: 'column', overflow: 'hidden', height: '100%' }}>
        {selectedField && (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ padding: '20px', borderBottom: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ ...sectionHeaderStyle, color: '#111827', fontSize: '0.9rem', textTransform: 'none' }}>{selectedField.type === 'terms' ? 'Question Properties' : `${ELEMENT_TYPES.flatMap(c => c.items).find(i => i.type === selectedField.type)?.label} Properties`}</h3>
              <button onClick={() => setSelectedFieldId(null)} style={closeBtnStyle}><X size={18} /></button>
            </div>
            <div style={{ display: 'flex', borderBottom: '1px solid #f3f4f6', overflowX: 'auto' }}>
              {(selectedField.type === 'heading' ? ['GENERAL', 'STYLE', 'ADVANCED'] : selectedField.type === 'image' ? ['GENERAL', 'ADVANCED'] : selectedField.type === 'file' ? ['GENERAL', 'OPTIONS', 'MULTIPLE', 'ADVANCED'] : selectedField.type === 'time' ? ['GENERAL', 'OPTIONS', 'RANGE', 'ADVANCED'] : selectedField.type === 'date' ? ['GENERAL', 'OPTIONS', 'TIME', 'LIMITS', 'ADVANCED'] : (selectedField.type === 'radio' || selectedField.type === 'checkbox') ? ['GENERAL', 'OPTIONS', 'SURVEYING', 'ADVANCED'] : selectedField.type === 'submit' ? ['GENERAL', 'BUTTONS', 'ADVANCED'] : selectedField.type === 'checklist' ? ['GENERAL', 'OPTIONS', 'ADVANCED'] : ['GENERAL', 'OPTIONS', 'ADVANCED']).map(tab => (
                <button key={tab} onClick={() => setSelectedTab(tab)} style={{ flexShrink: 0, padding: '12px 16px', border: 'none', background: 'none', fontSize: '0.7rem', fontWeight: '700', color: selectedTab === tab ? 'var(--primary)' : '#9ca3af', borderBottom: selectedTab === tab ? '2px solid var(--primary)' : 'none', cursor: 'pointer', transition: 'all 0.2s' }}>{tab}</button>
              ))}
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {selectedTab === 'GENERAL' && (
                <>
                  {selectedField.type === 'image' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                      <div><label style={PropLabelStyle}>Image</label><button onClick={() => updateField(selectedField.id, { image: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' })} style={{ width: '100%', padding: '10px 16px', backgroundColor: '#e2e8f0', color: '#1e293b', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><ImageIcon size={18} /> Choose a file</button></div>
                      <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}><label style={PropLabelStyle}>Size</label><div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ display: 'flex', flex: 1 }}><input type="number" value={selectedField.imageWidth} onChange={(e) => updateField(selectedField.id, { imageWidth: parseInt(e.target.value) })} style={{ ...PropInputStyle, borderRadius: '8px 0 0 8px', flex: 1 }} /><div style={{ padding: '0 8px', backgroundColor: '#f3f4f6', border: '1px solid #e5e7eb', borderLeft: 'none', borderRadius: '0 8px 8px 0', display: 'flex', alignItems: 'center', fontSize: '0.7rem', fontWeight: '700', color: '#6b7280' }}>PX</div></div><Lock size={16} color="#9ca3af" /><div style={{ display: 'flex', flex: 1 }}><input type="number" value={selectedField.imageHeight} onChange={(e) => updateField(selectedField.id, { imageHeight: parseInt(e.target.value) })} style={{ ...PropInputStyle, borderRadius: '8px 0 0 8px', flex: 1 }} /><div style={{ padding: '0 8px', backgroundColor: '#f3f4f6', border: '1px solid #e5e7eb', borderLeft: 'none', borderRadius: '0 8px 8px 0', display: 'flex', alignItems: 'center', fontSize: '0.7rem', fontWeight: '700', color: '#6b7280' }}>PX</div></div></div><div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}><span style={{ fontSize: '0.65rem', color: '#9ca3af' }}>Width</span><span style={{ fontSize: '0.65rem', color: '#9ca3af' }}>Height</span></div></div>
                      <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}><label style={PropLabelStyle}>Image Alignment</label><div style={{ display: 'flex', gap: '2px', backgroundColor: '#f3f4f6', padding: '2px', borderRadius: '8px' }}>{['left', 'center', 'right'].map(align => (<button key={align} onClick={() => updateField(selectedField.id, { imageAlign: align as any })} style={{ flex: 1, padding: '8px', border: 'none', borderRadius: '6px', backgroundColor: selectedField.imageAlign === align ? 'var(--primary)' : 'transparent', color: selectedField.imageAlign === align ? 'white' : '#6b7280', cursor: 'pointer', textTransform: 'uppercase', fontSize: '0.65rem', fontWeight: '700' }}>{align}</button>))}</div><p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Select how the image is aligned horizontally</p></div>
                    </div>
                  )}
                  {selectedField.type !== 'image' && (
                    <>
                      <div><label style={PropLabelStyle}>{selectedField.type === 'heading' ? 'Heading Text' : selectedField.type === 'submit' ? 'Button Text' : 'Field Label'}</label><input type="text" value={selectedField.type === 'submit' ? selectedField.buttonText : selectedField.label} onChange={(e) => updateField(selectedField.id, selectedField.type === 'submit' ? { buttonText: e.target.value } : { label: e.target.value })} style={PropInputStyle} /></div>
                      {(selectedField.type === 'terms' || selectedField.type === 'checklist') && (
                        <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}><label style={PropLabelStyle}>Label</label><div onClick={() => updateField(selectedField.id, { showLabel: !selectedField.showLabel })} style={{ width: '44px', height: '24px', backgroundColor: selectedField.showLabel ? 'var(--primary)' : '#e5e7eb', borderRadius: '12px', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: selectedField.showLabel ? 'flex-end' : 'flex-start' }}><div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%' }} /></div><p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Enable/disable the field label</p></div>
                      )}
                      <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}><label style={PropLabelStyle}>{selectedField.type === 'submit' ? 'Alignment' : 'Label Align'}</label><div style={{ display: 'flex', gap: '2px', backgroundColor: '#f3f4f6', padding: '2px', borderRadius: '8px' }}>{['top', 'right', 'left'].map(align => (<button key={align} onClick={() => updateField(selectedField.id, { alignment: align as any })} style={{ flex: 1, padding: '8px', border: 'none', borderRadius: '6px', backgroundColor: selectedField.alignment === align ? 'var(--primary)' : 'transparent', color: selectedField.alignment === align ? 'white' : '#6b7280', cursor: 'pointer', textTransform: 'uppercase', fontSize: '0.65rem', fontWeight: '700' }}>{align}</button>))}</div><div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px' }}><CheckSquare size={16} color="var(--primary)" /> <span style={{ fontSize: '0.75rem', fontWeight: '600', color: '#6b7280' }}>Set as form default</span></div><p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Select how the {selectedField.type === 'submit' ? 'button' : 'label text'} is aligned horizontally</p></div>
                      {(selectedField.type === 'terms' || selectedField.type === 'checklist') && (
                        <>
                          <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}><label style={PropLabelStyle}>Align</label><div style={{ display: 'flex', gap: '2px', backgroundColor: '#f3f4f6', padding: '2px', borderRadius: '8px' }}>{['left', 'center', 'right'].map(align => (<button key={align} onClick={() => updateField(selectedField.id, { widgetAlignment: align as any })} style={{ flex: 1, padding: '8px', border: 'none', borderRadius: '6px', backgroundColor: selectedField.widgetAlignment === align ? 'var(--primary)' : 'transparent', color: selectedField.widgetAlignment === align ? 'white' : '#6b7280', cursor: 'pointer', textTransform: 'uppercase', fontSize: '0.65rem', fontWeight: '700' }}>{align}</button>))}</div><p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Select how the input is aligned horizontally</p></div>
                          <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}><label style={PropLabelStyle}>Width</label><div style={{ display: 'flex' }}><input type="number" value={selectedField.width} onChange={(e) => updateField(selectedField.id, { width: parseInt(e.target.value) })} style={{ ...PropInputStyle, borderRadius: '8px 0 0 8px', flex: 1 }} /><div style={{ padding: '0 12px', backgroundColor: '#f3f4f6', border: '1px solid #e5e7eb', borderLeft: 'none', borderRadius: '0 8px 8px 0', display: 'flex', alignItems: 'center', fontSize: '0.75rem', fontWeight: '700', color: '#6b7280' }}>PX</div></div></div>
                        </>
                      )}
                      {selectedField.type === 'terms' && (
                        <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}><label style={PropLabelStyle}>Height</label><div style={{ display: 'flex' }}><input type="number" value={selectedField.height} onChange={(e) => updateField(selectedField.id, { height: parseInt(e.target.value) })} style={{ ...PropInputStyle, borderRadius: '8px 0 0 8px', flex: 1 }} /><div style={{ padding: '0 12px', backgroundColor: '#f3f4f6', border: '1px solid #e5e7eb', borderLeft: 'none', borderRadius: '0 8px 8px 0', display: 'flex', alignItems: 'center', fontSize: '0.75rem', fontWeight: '700', color: '#6b7280' }}>PX</div></div></div>
                      )}
                      {selectedField.type === 'heading' && (
                        <>
                          <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}>
                            <label style={PropLabelStyle}>Subheading Text</label>
                            <input type="text" value={selectedField.subheader} onChange={(e) => updateField(selectedField.id, { subheader: e.target.value })} style={PropInputStyle} />
                            <p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Add smaller text below the heading</p>
                          </div>
                          <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}>
                            <label style={PropLabelStyle}>Heading Size</label>
                            <div style={{ display: 'flex', gap: '2px', backgroundColor: '#f3f4f6', padding: '2px', borderRadius: '8px' }}>
                              {['default', 'large', 'small'].map(size => (
                                <button key={size} onClick={() => updateField(selectedField.id, { size: size as any })} style={{ flex: 1, padding: '8px', border: 'none', borderRadius: '6px', backgroundColor: selectedField.size === size ? 'var(--primary)' : 'transparent', color: selectedField.size === size ? 'white' : '#6b7280', cursor: 'pointer', textTransform: 'uppercase', fontSize: '0.65rem', fontWeight: '700' }}>{size}</button>
                              ))}
                            </div>
                          </div>
                          <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}>
                            <label style={PropLabelStyle}>Text Alignment</label>
                            <div style={{ display: 'flex', gap: '2px', backgroundColor: '#f3f4f6', padding: '2px', borderRadius: '8px' }}>
                              {['left', 'center', 'right'].map(align => (
                                <button key={align} onClick={() => updateField(selectedField.id, { alignment: align as any })} style={{ flex: 1, padding: '8px', border: 'none', borderRadius: '6px', backgroundColor: selectedField.alignment === align ? 'var(--primary)' : 'transparent', color: selectedField.alignment === align ? 'white' : '#6b7280', cursor: 'pointer', textTransform: 'uppercase', fontSize: '0.65rem', fontWeight: '700' }}>{align}</button>
                              ))}
                            </div>
                            <p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Select how the heading is aligned horizontally</p>
                          </div>
                        </>
                      )}
                      {selectedField.type === 'submit' && (
                        <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}>
                          <label style={PropLabelStyle}>Size</label>
                          <div style={{ display: 'flex', gap: '2px', backgroundColor: '#f3f4f6', padding: '2px', borderRadius: '8px' }}>
                            {['small', 'medium', 'large'].map(sz => (<button key={sz} onClick={() => updateField(selectedField.id, { size: sz as any })} style={{ flex: 1, padding: '8px', border: 'none', borderRadius: '6px', backgroundColor: selectedField.size === sz ? 'var(--primary)' : 'transparent', color: selectedField.size === sz ? 'white' : '#6b7280', cursor: 'pointer', textTransform: 'uppercase', fontSize: '0.65rem', fontWeight: '700' }}>{sz}</button>))}
                          </div>
                        </div>
                      )}
                      {selectedField.type === 'date' && (
                        <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}><label style={PropLabelStyle}>Separator</label><div style={{ display: 'flex', gap: '8px' }}>{['-', '/', '.'].map(sep => (<button key={sep} onClick={() => updateField(selectedField.id, { dateSeparator: sep as any, placeholder: selectedField.dateFormat?.replace(/-/g, sep) })} style={{ width: '36px', height: '36px', border: 'none', borderRadius: '6px', backgroundColor: selectedField.dateSeparator === sep ? 'var(--primary)' : '#f3f4f6', color: selectedField.dateSeparator === sep ? 'white' : '#6b7280', cursor: 'pointer', fontSize: '1rem', fontWeight: '700' }}>{sep}</button>))}</div><p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Select a character to use between date fields</p></div>
                      )}
                      {(selectedField.type === 'tel' || selectedField.type === 'date' || selectedField.type === 'text' || selectedField.type === 'textarea' || selectedField.type === 'dropdown' || selectedField.type === 'radio' || selectedField.type === 'checkbox' || selectedField.type === 'number' || selectedField.type === 'file' || selectedField.type === 'spinner' || selectedField.type === 'star') && (
                        <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}><label style={PropLabelStyle}>{selectedField.type === 'number' || selectedField.type === 'spinner' || selectedField.type === 'star' ? 'Sub Label' : 'Sublabel'}</label><div style={{ border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden' }}><div style={{ display: 'flex' }}><div style={{ width: '100px', padding: '10px 12px', backgroundColor: '#f9fafb', fontSize: '0.75rem', fontWeight: '600', color: '#6b7280', borderRight: '1px solid #f3f4f6' }}>{selectedField.type === 'date' ? 'Date' : 'Sublabel'}</div><input type="text" value={selectedField.subheader} onChange={(e) => updateField(selectedField.id, { subheader: e.target.value })} style={{ flex: 1, border: 'none', padding: '10px 12px', fontSize: '0.8rem', outline: 'none' }} /></div></div><p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Add a short description below the field</p></div>
                      )}
                      {selectedField.type === 'time' && (
                        <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}>
                          <label style={PropLabelStyle}>Sublabels</label>
                          <div style={{ display: 'flex', border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                              <div style={{ display: 'flex', borderBottom: '1px solid #f3f4f6' }}><div style={{ width: '100px', padding: '10px 12px', backgroundColor: '#f9fafb', fontSize: '0.75rem', fontWeight: '600', color: '#374151', borderRight: '1px solid #f3f4f6' }}>Hour</div><input type="text" value={selectedField.hourLabel} onChange={(e) => updateField(selectedField.id, { hourLabel: e.target.value, subheader: `${e.target.value} ${selectedField.minutesLabel}` })} style={{ flex: 1, border: 'none', padding: '10px 12px', fontSize: '0.8rem', outline: 'none' }} /></div>
                              <div style={{ display: 'flex' }}><div style={{ width: '100px', padding: '10px 12px', backgroundColor: '#f9fafb', fontSize: '0.75rem', fontWeight: '600', color: '#374151', borderRight: '1px solid #f3f4f6' }}>Minutes</div><input type="text" value={selectedField.minutesLabel} onChange={(e) => updateField(selectedField.id, { minutesLabel: e.target.value, subheader: `${selectedField.hourLabel} ${e.target.value}` })} style={{ flex: 1, border: 'none', padding: '10px 12px', fontSize: '0.8rem', outline: 'none' }} /></div>
                            </div>
                          </div>
                        </div>
                      )}
                      {selectedField.type === 'fullname' && (
                        <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}>
                          <label style={PropLabelStyle}>Sublabels</label>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {selectedField.showPrefix && (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><span style={{ fontSize: '0.75rem', width: '80px', color: '#6b7280' }}>Prefix</span><input type="text" value={selectedField.prefixLabel} onChange={(e) => updateField(selectedField.id, { prefixLabel: e.target.value })} style={{ ...PropInputStyle, flex: 1 }} /></div>
                            )}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><span style={{ fontSize: '0.75rem', width: '80px', color: '#6b7280' }}>First Name</span><input type="text" value={selectedField.subLabel1} onChange={(e) => updateField(selectedField.id, { subLabel1: e.target.value })} style={{ ...PropInputStyle, flex: 1 }} /></div>
                            {selectedField.showMiddleName && (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><span style={{ fontSize: '0.75rem', width: '80px', color: '#6b7280' }}>Middle Name</span><input type="text" value={selectedField.middleNameLabel} onChange={(e) => updateField(selectedField.id, { middleNameLabel: e.target.value })} style={{ ...PropInputStyle, flex: 1 }} /></div>
                            )}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><span style={{ fontSize: '0.75rem', width: '80px', color: '#6b7280' }}>Last Name</span><input type="text" value={selectedField.subLabel2} onChange={(e) => updateField(selectedField.id, { subLabel2: e.target.value })} style={{ ...PropInputStyle, flex: 1 }} /></div>
                            {selectedField.showSuffix && (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><span style={{ fontSize: '0.75rem', width: '80px', color: '#6b7280' }}>Suffix</span><input type="text" value={selectedField.suffixLabel} onChange={(e) => updateField(selectedField.id, { suffixLabel: e.target.value })} style={{ ...PropInputStyle, flex: 1 }} /></div>
                            )}
                          </div>
                        </div>
                      )}
                      {selectedField.type === 'address' && (
                        <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}><label style={PropLabelStyle}>Sublabels</label><div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>{['Street', 'Street 2', 'City', 'State', 'Zip', 'Country'].map((l, idx) => (<div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><span style={{ fontSize: '0.75rem', width: '80px', color: '#6b7280' }}>{l}</span><input type="text" value={selectedField.subLabels?.[idx]} onChange={(e) => { const nsl = [...(selectedField.subLabels || [])]; nsl[idx] = e.target.value; updateField(selectedField.id, { subLabels: nsl }); }} style={{ ...PropInputStyle, flex: 1 }} /></div>))}</div></div>
                      )}
                    </>
                  )}
                  <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px', marginBottom: '20px' }}><label style={PropLabelStyle}>Duplicate Field</label><button onClick={() => duplicateField(selectedField.id)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', backgroundColor: '#dbeafe', color: '#1e40af', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '0.75rem', fontWeight: '700' }}><Columns size={16} /> DUPLICATE</button><p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Duplicate this field with all saved settings</p></div>
                </>
              )}
              {selectedTab === 'STYLE' && selectedField.type === 'heading' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div>
                    <label style={PropLabelStyle}>Add Heading Image</label>
                    <div style={{ border: '1px solid #e5e7eb', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                      {selectedField.image ? (
                        <div style={{ position: 'relative', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <img src={selectedField.image} alt="Heading" style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px' }} />
                          <div style={{ marginTop: '12px', textAlign: 'center' }}>
                            <p style={{ fontSize: '0.7rem', color: '#6b7280', margin: '0 0 4px 0', wordBreak: 'break-all' }}>heading-image.png</p>
                            <button onClick={() => updateField(selectedField.id, { image: '' })} style={{ background: 'none', border: 'none', color: '#f97316', fontSize: '0.75rem', fontWeight: '700', cursor: 'pointer' }}>Remove Image</button>
                          </div>
                        </div>
                      ) : (
                        <button onClick={() => updateField(selectedField.id, { image: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' })} style={{ width: '100%', height: '120px', border: '2px dashed #e5e7eb', borderRadius: '12px', background: 'none', color: '#9ca3af', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer' }}>
                          <ImageIcon size={24} />
                          <span style={{ fontSize: '0.75rem', fontWeight: '600' }}>Choose Image</span>
                        </button>
                      )}
                    </div>
                  </div>
                  <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}>
                    <label style={PropLabelStyle}>Alternative Text</label>
                    <input type="text" value={selectedField.imageAlt} onChange={(e) => updateField(selectedField.id, { imageAlt: e.target.value })} style={PropInputStyle} />
                    <p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Add alt text for accessibility and SEO purposes. This text will be shown if the image can't be loaded.</p>
                  </div>
                  <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}>
                    <label style={PropLabelStyle}>Image Width</label>
                    <div style={{ display: 'flex' }}>
                      <input type="number" value={selectedField.imageWidth} onChange={(e) => updateField(selectedField.id, { imageWidth: parseInt(e.target.value) })} style={{ ...PropInputStyle, borderRadius: '8px 0 0 8px', flex: 1 }} />
                      <div style={{ padding: '0 12px', backgroundColor: '#f3f4f6', border: '1px solid #e5e7eb', borderLeft: 'none', borderRadius: '0 8px 8px 0', display: 'flex', alignItems: 'center', fontSize: '0.75rem', fontWeight: '700', color: '#6b7280' }}>PX</div>
                    </div>
                  </div>
                  <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}>
                    <label style={PropLabelStyle}>Image Alignment</label>
                    <div style={{ display: 'flex', gap: '2px', backgroundColor: '#f3f4f6', padding: '2px', borderRadius: '8px' }}>
                      {['left', 'top', 'right'].map(align => (
                        <button key={align} onClick={() => updateField(selectedField.id, { imageAlign: align as any })} style={{ flex: 1, padding: '8px', border: 'none', borderRadius: '6px', backgroundColor: (selectedField.imageAlign || 'left') === align ? 'var(--primary)' : 'transparent', color: (selectedField.imageAlign || 'left') === align ? 'white' : '#6b7280', cursor: 'pointer', textTransform: 'uppercase', fontSize: '0.65rem', fontWeight: '700' }}>{align}</button>
                      ))}
                    </div>
                    <p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Select how the image is aligned horizontally</p>
                  </div>
                  <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}>
                    <label style={PropLabelStyle}>Text Alignment</label>
                    <div style={{ display: 'flex', gap: '2px', backgroundColor: '#f3f4f6', padding: '2px', borderRadius: '8px' }}>
                      {['top', 'middle', 'bottom'].map(vAlign => (
                        <button key={vAlign} onClick={() => updateField(selectedField.id, { verticalAlign: vAlign as any })} style={{ flex: 1, padding: '8px', border: 'none', borderRadius: '6px', backgroundColor: (selectedField.verticalAlign || 'middle') === vAlign ? 'var(--primary)' : 'transparent', color: (selectedField.verticalAlign || 'middle') === vAlign ? 'white' : '#6b7280', cursor: 'pointer', textTransform: 'uppercase', fontSize: '0.65rem', fontWeight: '700' }}>{vAlign}</button>
                      ))}
                    </div>
                    <p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Select how the heading text is aligned vertically</p>
                  </div>
                </div>
              )}
              {selectedTab === 'OPTIONS' && (
                <>
                  {(selectedField.type === 'terms' || selectedField.type === 'checklist' || selectedField.type === 'dynamic_dropdown') && <div style={{ color: '#9ca3af', fontSize: '0.8rem', textAlign: 'center', marginTop: '40px' }}>{selectedField.type === 'terms' ? 'Terms & Conditions' : selectedField.type === 'checklist' ? 'Checklist' : 'Dynamic Dropdown'} settings are in the Widget Settings modal.</div>}
                  {(selectedField.type === 'dropdown' || selectedField.type === 'radio' || selectedField.type === 'checkbox' || selectedField.type === 'switch') && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                      <div>
                        <label style={PropLabelStyle}>Options</label>
                        <textarea 
                          value={selectedField.options} 
                          onChange={(e) => updateField(selectedField.id, { options: e.target.value })} 
                          style={{ ...PropInputStyle, height: '150px', resize: 'none', lineHeight: '1.5' }} 
                        />
                        <p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Enter each option on a new line</p>
                      </div>
                      {selectedField.type === 'dropdown' && (
                        <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}>
                          <label style={PropLabelStyle}>Visible Options</label>
                          <input type="number" value={selectedField.visibleOptions || 1} onChange={(e) => updateField(selectedField.id, { visibleOptions: parseInt(e.target.value) })} style={PropInputStyle} />
                          <p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Number of options to show without scrolling</p>
                        </div>
                      )}
                    </div>
                  )}
                  {selectedField.type === 'star' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                      <div>
                        <label style={PropLabelStyle}>Rating Icon</label>
                        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                          {[
                            { id: 'star', icon: Star },
                            { id: 'heart', icon: Heart },
                            { id: 'lightbulb', icon: Lightbulb },
                            { id: 'zap', icon: Zap },
                            { id: 'flag', icon: Flag },
                            { id: 'shield', icon: Shield },
                            { id: 'plus', icon: PlusCircle }
                          ].map(item => (
                            <button key={item.id} onClick={() => updateField(selectedField.id, { ratingIcon: item.id as any })} style={{ width: '38px', height: '38px', borderRadius: '6px', border: '1px solid', borderColor: selectedField.ratingIcon === item.id ? 'var(--primary)' : '#e5e7eb', backgroundColor: selectedField.ratingIcon === item.id ? '#f0fdf4' : 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s' }}>
                              <item.icon size={20} color={selectedField.ratingIcon === item.id ? 'var(--primary)' : '#6b7280'} />
                            </button>
                          ))}
                        </div>
                        <p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Select an icon for your rating scale</p>
                      </div>
                      <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}>
                        <label style={PropLabelStyle}>Rating Amount</label>
                        <input type="number" value={selectedField.ratingAmount} onChange={(e) => updateField(selectedField.id, { ratingAmount: parseInt(e.target.value) })} style={PropInputStyle} />
                        <p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Enter a maximum value for your rating scale</p>
                      </div>
                    </div>
                  )}
                  {selectedField.type === 'scale' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                      <div><label style={PropLabelStyle}>Lowest Rating Text</label><input type="text" value={selectedField.lowestRatingText} onChange={(e) => updateField(selectedField.id, { lowestRatingText: e.target.value })} style={PropInputStyle} /><p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Enter text for the scale's lowest rating</p></div>
                      <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}><label style={PropLabelStyle}>Highest Rating Text</label><input type="text" value={selectedField.highestRatingText} onChange={(e) => updateField(selectedField.id, { highestRatingText: e.target.value })} style={PropInputStyle} /><p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Enter text for the scale's highest rating</p></div>
                      <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}><label style={PropLabelStyle}>Lowest Rating Value</label><input type="number" value={selectedField.lowestRatingValue} onChange={(e) => updateField(selectedField.id, { lowestRatingValue: parseInt(e.target.value) })} style={PropInputStyle} /><p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Enter a number for the scale's lowest rating</p></div>
                      <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}><label style={PropLabelStyle}>Highest Rating Value</label><input type="number" value={selectedField.highestRatingValue} onChange={(e) => updateField(selectedField.id, { highestRatingValue: parseInt(e.target.value) })} style={PropInputStyle} /><p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Enter a number for the scale's highest rating</p></div>
                    </div>
                  )}
                  {selectedField.type === 'spinner' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                      <div><label style={PropLabelStyle}>Entry Limits</label><div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><div onClick={() => updateField(selectedField.id, { entryLimit: !selectedField.entryLimit })} style={{ width: '44px', height: '24px', backgroundColor: selectedField.entryLimit ? 'var(--primary)' : '#e5e7eb', borderRadius: '12px', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: selectedField.entryLimit ? 'flex-end' : 'flex-start' }}><div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%' }} /></div><div style={{ display: 'flex', gap: '8px', flex: 1 }}><div style={{ flex: 1 }}><input type="number" value={selectedField.min} onChange={(e) => updateField(selectedField.id, { min: parseInt(e.target.value) })} style={PropInputStyle} /><span style={{ fontSize: '0.65rem', color: '#9ca3af', display: 'block', marginTop: '4px' }}>Minimum</span></div><div style={{ flex: 1 }}><input type="number" value={selectedField.max} onChange={(e) => updateField(selectedField.id, { max: parseInt(e.target.value) })} style={PropInputStyle} /><span style={{ fontSize: '0.65rem', color: '#9ca3af', display: 'block', marginTop: '4px' }}>Maximum</span></div></div></div></div>
                      <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}><label style={PropLabelStyle}>Width</label><div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><div onClick={() => updateField(selectedField.id, { dynamicWidth: !selectedField.dynamicWidth })} style={{ width: '44px', height: '24px', backgroundColor: selectedField.dynamicWidth ? 'var(--primary)' : '#e5e7eb', borderRadius: '12px', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: selectedField.dynamicWidth ? 'flex-end' : 'flex-start' }}><div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%' }} /></div><div style={{ display: 'flex', flex: 1 }}><input type="number" value={selectedField.width} onChange={(e) => updateField(selectedField.id, { width: parseInt(e.target.value) })} style={{ ...PropInputStyle, borderRadius: '8px 0 0 8px', flex: 1 }} /><div style={{ padding: '0 12px', backgroundColor: '#f3f4f6', border: '1px solid #e5e7eb', borderLeft: 'none', borderRadius: '0 8px 8px 0', display: 'flex', alignItems: 'center', fontSize: '0.75rem', fontWeight: '700', color: '#6b7280' }}>PX</div></div></div><p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>The width of this field will change according to your form's width.</p></div>
                      <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}><label style={PropLabelStyle}>Interval Amount</label><input type="number" value={selectedField.intervalAmount} onChange={(e) => updateField(selectedField.id, { intervalAmount: parseInt(e.target.value) })} style={PropInputStyle} /><p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Enter a number to increase or decrease by</p></div>
                      <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}><label style={PropLabelStyle}>No Decimals</label><div onClick={() => updateField(selectedField.id, { noDecimals: !selectedField.noDecimals })} style={{ width: '44px', height: '24px', backgroundColor: selectedField.noDecimals ? 'var(--primary)' : '#e5e7eb', borderRadius: '12px', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: selectedField.noDecimals ? 'flex-end' : 'flex-start' }}><div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%' }} /></div><p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Prevent decimal values in this field.</p></div>
                      <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}><label style={PropLabelStyle}>Negative Values</label><div onClick={() => updateField(selectedField.id, { allowNegative: !selectedField.allowNegative })} style={{ width: '44px', height: '24px', backgroundColor: selectedField.allowNegative ? 'var(--primary)' : '#e5e7eb', borderRadius: '12px', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: selectedField.allowNegative ? 'flex-end' : 'flex-start' }}><div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%' }} /></div><p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Accept negative values in this field</p></div>
                    </div>
                  )}
                  {selectedField.type === 'fullname' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                      <div>
                        <label style={PropLabelStyle}>Middle Name</label>
                        <div onClick={() => updateField(selectedField.id, { showMiddleName: !selectedField.showMiddleName })} style={{ width: '44px', height: '24px', backgroundColor: selectedField.showMiddleName ? 'var(--primary)' : '#e5e7eb', borderRadius: '12px', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: selectedField.showMiddleName ? 'flex-end' : 'flex-start' }}><div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%' }} /></div>
                        <p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Let users enter a middle name</p>
                      </div>
                      <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}>
                        <label style={PropLabelStyle}>Prefix</label>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div onClick={() => updateField(selectedField.id, { showPrefix: !selectedField.showPrefix })} style={{ width: '44px', height: '24px', backgroundColor: selectedField.showPrefix ? 'var(--primary)' : '#e5e7eb', borderRadius: '12px', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: selectedField.showPrefix ? 'flex-end' : 'flex-start' }}><div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%' }} /></div>
                          <div style={{ display: 'flex', border: '1px solid #e5e7eb', borderRadius: '6px', overflow: 'hidden' }}>
                            <button onClick={() => updateField(selectedField.id, { prefixType: 'textbox' })} style={{ padding: '6px 12px', fontSize: '0.7rem', fontWeight: '700', border: 'none', backgroundColor: selectedField.prefixType === 'textbox' ? 'var(--primary)' : 'white', color: selectedField.prefixType === 'textbox' ? 'white' : '#4b5563', cursor: 'pointer' }}>TEXT BOX</button>
                            <button onClick={() => updateField(selectedField.id, { prefixType: 'dropdown' })} style={{ padding: '6px 12px', fontSize: '0.7rem', fontWeight: '700', border: 'none', backgroundColor: selectedField.prefixType === 'dropdown' ? 'var(--primary)' : 'white', color: selectedField.prefixType === 'dropdown' ? 'white' : '#4b5563', borderLeft: '1px solid #e5e7eb', cursor: 'pointer' }}>DROPDOWN</button>
                          </div>
                        </div>
                        <p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Let users enter a title before their name</p>
                      </div>
                      <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}>
                        <label style={PropLabelStyle}>Suffix</label>
                        <div onClick={() => updateField(selectedField.id, { showSuffix: !selectedField.showSuffix })} style={{ width: '44px', height: '24px', backgroundColor: selectedField.showSuffix ? 'var(--primary)' : '#e5e7eb', borderRadius: '12px', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: selectedField.showSuffix ? 'flex-end' : 'flex-start' }}><div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%' }} /></div>
                        <p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Let users enter a title after their name</p>
                      </div>
                    </div>
                  )}
                  {selectedField.type === 'address' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                      <div>
                        <label style={PropLabelStyle}>Field Options</label>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                          {[
                            'Street Address',
                            'Street Address 2',
                            'City',
                            'State',
                            'Postal/Zip Code',
                            'Country'
                          ].map(opt => {
                            const isSelected = (selectedField.showAddressFields || []).includes(opt);
                            return (
                              <button 
                                key={opt} 
                                onClick={() => {
                                  const current = selectedField.showAddressFields || [];
                                  const next = isSelected ? current.filter(x => x !== opt) : [...current, opt];
                                  updateField(selectedField.id, { showAddressFields: next });
                                }}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '8px',
                                  padding: '8px 12px',
                                  backgroundColor: isSelected ? 'var(--primary)' : '#f3f4f6',
                                  color: isSelected ? 'white' : '#4b5563',
                                  border: `1px solid ${isSelected ? 'var(--primary)' : '#e5e7eb'}`,
                                  borderRadius: '6px',
                                  fontSize: '0.75rem',
                                  fontWeight: '600',
                                  cursor: 'pointer',
                                  transition: 'all 0.2s'
                                }}
                              >
                                <div style={{ 
                                  width: '16px', 
                                  height: '16px', 
                                  borderRadius: '3px', 
                                  backgroundColor: isSelected ? 'white' : 'white', 
                                  border: `1px solid ${isSelected ? 'white' : '#d1d5db'}`,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center'
                                }}>
                                  {isSelected && <Check size={12} color="var(--primary)" strokeWidth={3} />}
                                </div>
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        <p style={{ fontSize: '0.7rem', color: '#9ca3af' }}>Select which fields to include on your form</p>
                      </div>

                      <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}>
                        <label style={PropLabelStyle}>State Options</label>
                        <div style={{ display: 'flex', backgroundColor: '#f3f4f6', padding: '2px', borderRadius: '4px' }}>
                          <button 
                            onClick={() => updateField(selectedField.id, { stateOptionType: 'textbox' })}
                            style={{
                              flex: 1,
                              padding: '10px',
                              border: 'none',
                              borderRadius: '3px',
                              backgroundColor: (selectedField.stateOptionType || 'textbox') === 'textbox' ? 'var(--primary)' : 'transparent',
                              color: (selectedField.stateOptionType || 'textbox') === 'textbox' ? 'white' : '#6b7280',
                              fontSize: '0.75rem',
                              fontWeight: '700',
                              cursor: 'pointer'
                            }}
                          >
                            TEXT BOX
                          </button>
                          <button 
                            onClick={() => updateField(selectedField.id, { stateOptionType: 'dropdown' })}
                            style={{
                              flex: 1,
                              padding: '10px',
                              border: 'none',
                              borderRadius: '3px',
                              backgroundColor: selectedField.stateOptionType === 'dropdown' ? 'var(--primary)' : 'transparent',
                              color: selectedField.stateOptionType === 'dropdown' ? 'white' : '#6b7280',
                              fontSize: '0.75rem',
                              fontWeight: '700',
                              cursor: 'pointer'
                            }}
                          >
                            AMERICAN STATES
                          </button>
                        </div>
                        <p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '12px' }}>Give your users a text box or predefined options.</p>
                      </div>
                    </div>
                  )}
                </>
              )}
              {selectedTab === 'ADVANCED' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  {selectedField.type === 'address' || selectedField.type === 'fullname' ? (
                    <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <label style={PropLabelStyle}>Sub-Field Placeholders</label>
                      {(selectedField.type === 'address' ? [
                        'Street Address', 'Street Address Line 2', 'City', 'State / Province', 'Postal / Zip Code'
                      ] : [
                        'Prefix', 'First Name', 'Middle Name', 'Last Name', 'Suffix'
                      ]).map((label, idx) => (
                        <div key={idx}>
                          <label style={{ ...PropLabelStyle, fontSize: '0.65rem', marginBottom: '4px', color: '#9ca3af' }}>{label}</label>
                          <input 
                            type="text" 
                            value={selectedField.placeholders?.[idx] || ''} 
                            onChange={(e) => {
                              const newPls = [...(selectedField.placeholders || ['', '', '', '', ''])];
                              newPls[idx] = e.target.value;
                              updateField(selectedField.id, { placeholders: newPls });
                            }} 
                            style={PropInputStyle} 
                            placeholder={`Enter ${label.toLowerCase()} placeholder...`} 
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}>
                      <label style={PropLabelStyle}>Placeholder</label>
                      <input type="text" value={selectedField.placeholder || ''} onChange={(e) => updateField(selectedField.id, { placeholder: e.target.value })} style={PropInputStyle} placeholder="Enter placeholder text..." />
                      <p style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '8px' }}>Enter the text that appears before a user types</p>
                    </div>
                  )}
                  <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}>
                    <label style={PropLabelStyle}>Hover Text</label>
                    <textarea value={selectedField.hoverText} onChange={(e) => updateField(selectedField.id, { hoverText: e.target.value })} style={{ ...PropInputStyle, height: '100px', resize: 'none' }} placeholder="Show a description when a user hovers over this field" />
                  </div>
                  {selectedField.type !== 'heading' && (
                    <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div><label style={{ ...PropLabelStyle, marginBottom: '0' }}>Read Only</label><p style={{ fontSize: '0.65rem', color: '#9ca3af', margin: 0 }}>Prevent entry in this field</p></div>
                        <div onClick={() => updateField(selectedField.id, { readOnly: !selectedField.readOnly })} style={{ width: '44px', height: '24px', backgroundColor: selectedField.readOnly ? 'var(--primary)' : '#e5e7eb', borderRadius: '12px', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: selectedField.readOnly ? 'flex-end' : 'flex-start' }}><div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%' }} /></div>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div><label style={{ ...PropLabelStyle, marginBottom: '0' }}>Required</label><p style={{ fontSize: '0.65rem', color: '#9ca3af', margin: 0 }}>Require input for this field</p></div>
                        <div onClick={() => updateField(selectedField.id, { required: !selectedField.required })} style={{ width: '44px', height: '24px', backgroundColor: selectedField.required ? 'var(--primary)' : '#e5e7eb', borderRadius: '12px', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: selectedField.required ? 'flex-end' : 'flex-start' }}><div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%' }} /></div>
                      </div>
                    </div>
                  )}
                  <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div><label style={{ ...PropLabelStyle, marginBottom: '0' }}>Hide field</label><p style={{ fontSize: '0.65rem', color: '#9ca3af', margin: 0 }}>Hide this field from the form</p></div>
                    <div onClick={() => updateField(selectedField.id, { hideField: !selectedField.hideField })} style={{ width: '44px', height: '24px', backgroundColor: selectedField.hideField ? 'var(--primary)' : '#e5e7eb', borderRadius: '12px', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: selectedField.hideField ? 'flex-end' : 'flex-start' }}><div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%' }} /></div>
                  </div>
                  
                  <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: selectedField.showIcon ? '16px' : '0' }}>
                      <div><label style={{ ...PropLabelStyle, marginBottom: '0' }}>Show Icon</label><p style={{ fontSize: '0.65rem', color: '#9ca3af', margin: 0 }}>Display icon on the left of label</p></div>
                      <div onClick={() => updateField(selectedField.id, { showIcon: !selectedField.showIcon })} style={{ width: '44px', height: '24px', backgroundColor: selectedField.showIcon ? 'var(--primary)' : '#e5e7eb', borderRadius: '12px', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: selectedField.showIcon ? 'flex-end' : 'flex-start' }}><div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%' }} /></div>
                    </div>
                    {selectedField.showIcon && (
                      <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                        <div style={{ position: 'relative', flex: 2 }}>
                          <div 
                            onClick={() => {
                              setActiveIconTarget({ id: selectedField.id, type: 'field' });
                              setIsIconModalOpen(true);
                            }}
                            style={{ ...PropInputStyle, paddingLeft: '40px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                          >
                            <span style={{ color: selectedField.icon ? '#374151' : '#9ca3af', fontSize: '0.875rem' }}>
                              {selectedField.icon || 'Select an icon...'}
                            </span>
                          </div>
                          <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', display: 'flex', alignItems: 'center', color: '#6b7280', pointerEvents: 'none' }}>
                            {selectedField.icon && LUCIDE_ICONS[selectedField.icon] ? React.createElement(LUCIDE_ICONS[selectedField.icon], { size: 18 }) : <Layers size={18} />}
                          </div>
                          <ChevronDown size={16} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', pointerEvents: 'none' }} />
                        </div>
                        <div style={{ position: 'relative', flex: 1 }}>
                          <input 
                            type="number" 
                            value={selectedField.iconSize || 18} 
                            onChange={(e) => updateField(selectedField.id, { iconSize: parseInt(e.target.value) || 0 })} 
                            style={{ ...PropInputStyle, paddingRight: '40px' }}
                            placeholder="Size"
                          />
                          <div style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', fontSize: '0.7rem', fontWeight: '700', color: '#9ca3af', pointerEvents: 'none' }}>PX</div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div><label style={{ ...PropLabelStyle, marginBottom: '0' }}>Shrink</label><p style={{ fontSize: '0.65rem', color: '#9ca3af', margin: 0 }}>Make field half-width</p></div>
                      <div onClick={() => updateField(selectedField.id, { shrink: !selectedField.shrink })} style={{ width: '44px', height: '24px', backgroundColor: selectedField.shrink ? 'var(--primary)' : '#e5e7eb', borderRadius: '12px', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: selectedField.shrink ? 'flex-end' : 'flex-start' }}><div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%' }} /></div>
                    </div>
                    {selectedField.shrink && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
                        <div><label style={{ ...PropLabelStyle, marginBottom: '0' }}>Move to a new line</label><p style={{ fontSize: '0.65rem', color: '#9ca3af', margin: 0 }}>Force this field to start on a new row</p></div>
                        <div onClick={() => updateField(selectedField.id, { moveToNewLine: !selectedField.moveToNewLine })} style={{ width: '44px', height: '24px', backgroundColor: selectedField.moveToNewLine ? 'var(--primary)' : '#e5e7eb', borderRadius: '12px', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: selectedField.moveToNewLine ? 'flex-end' : 'flex-start' }}><div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%' }} /></div>
                      </div>
                    )}
                  </div>
                  
                  <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '24px', marginTop: 'auto' }}>
                    <div onClick={() => setShowFieldDetails(!showFieldDetails)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', padding: '8px 0' }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: '800', color: '#374151', textTransform: 'uppercase', letterSpacing: '0.025em' }}>Field Details</span>
                      <ChevronDown size={18} color="#9ca3af" style={{ transform: showFieldDetails ? 'rotate(180deg)' : 'none', transition: 'all 0.2s' }} />
                    </div>
                    {showFieldDetails && (
                      <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div>
                          <label style={{ fontSize: '0.7rem', fontWeight: '700', color: '#6b7280', display: 'block', marginBottom: '8px' }}>Unique Name</label>
                          <input 
                            type="text" 
                            value={selectedField.uniqueName || selectedField.label?.toLowerCase().replace(/\s+/g, '_')} 
                            onChange={(e) => handleUniqueNameChange(e.target.value)} 
                            onBlur={validateUniqueName}
                            style={{ ...PropInputStyle, backgroundColor: 'white', color: '#374151', fontSize: '0.75rem' }} 
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.7rem', fontWeight: '700', color: '#6b7280', display: 'block', marginBottom: '8px' }}>Field ID</label>
                          <input 
                            type="text" 
                            value={selectedField.id} 
                            onChange={(e) => handleFieldIdChange(e.target.value)} 
                            style={{ ...PropInputStyle, backgroundColor: 'white', color: '#374151', fontSize: '0.75rem' }} 
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Widget Settings Modal */}
      {isWidgetModalOpen && (selectedField?.type === 'terms' || selectedField?.type === 'checklist' || selectedField?.type === 'dynamic_dropdown') && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
          <div style={{ backgroundColor: '#2d3343', borderRadius: '16px', width: '420px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
            <div style={{ padding: '24px', backgroundColor: '#374151', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ padding: '12px', backgroundColor: selectedField.type === 'dynamic_dropdown' ? '#10b981' : '#ef4444', borderRadius: '50%' }}>
                  {selectedField.type === 'terms' ? <FileCheck size={24} color="white" /> : 
                   selectedField.type === 'checklist' ? <ClipboardCheck size={24} color="white" /> : 
                   <Layers size={24} color="white" />}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: '700', margin: 0 }}>
                      {selectedField.type === 'dynamic_dropdown' ? 'Dynamic Dropdowns' : 'Widget Settings'}
                    </h3>
                    <p style={{ fontSize: '0.75rem', opacity: 0.8, margin: 0 }}>
                      {selectedField.type === 'terms' ? 'Terms & Conditions' : 
                       selectedField.type === 'checklist' ? 'Checklist' : 
                       'Add a nested dropdown menu to your form'}
                    </p>
                  </div>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '1px solid white', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.8 }}><span style={{ fontSize: '12px', fontWeight: 'bold' }}>i</span></div>
                </div>
              </div>
              <button onClick={() => setIsWidgetModalOpen(false)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}><X size={20} /></button>
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.1)', backgroundColor: '#374151' }}>
                {['GENERAL', 'CUSTOM CSS'].map(tab => (<button key={tab} style={{ padding: '12px 16px', border: 'none', background: 'none', fontSize: '0.75rem', fontWeight: '700', color: tab === 'GENERAL' ? '#f97316' : '#9ca3af', borderBottom: tab === 'GENERAL' ? '2px solid #f97316' : 'none', cursor: 'pointer' }}>{tab}</button>))}
              </div>
              <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', maxHeight: '500px', overflowY: 'auto' }}>
                {selectedField.type === 'terms' ? (
                  <>
                    <div><label style={{ ...PropLabelStyle, color: 'white' }}>Label Text</label><input type="text" value={selectedField.placeholder} onChange={(e) => updateField(selectedField.id, { placeholder: e.target.value })} style={{ ...PropInputStyle, backgroundColor: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }} /><p style={{ fontSize: '0.65rem', color: '#9ca3af', marginTop: '4px' }}>Wrap the words for the link in curly brackets, e.g. I agree to {"{terms}"}</p></div>
                    <div><label style={{ ...PropLabelStyle, color: 'white' }}>Terms Link</label><input type="text" value={selectedField.termsLink} onChange={(e) => updateField(selectedField.id, { termsLink: e.target.value })} style={{ ...PropInputStyle, backgroundColor: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }} /></div>
                    <div><label style={{ ...PropLabelStyle, color: 'white' }}>Theme</label><div style={{ position: 'relative' }}><select value={selectedField.termsTheme} onChange={(e) => updateField(selectedField.id, { termsTheme: e.target.value })} style={{ ...PropInputStyle, backgroundColor: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }}><option>Default</option></select><ChevronDown size={16} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', pointerEvents: 'none' }} /></div><p style={{ fontSize: '0.65rem', color: '#9ca3af', marginTop: '4px' }}>Customize widget with ready made themes.</p></div>
                    <div><label style={{ ...PropLabelStyle, color: 'white' }}>Accepted Text</label><input type="text" value={selectedField.termsAcceptedText} onChange={(e) => updateField(selectedField.id, { termsAcceptedText: e.target.value })} style={{ ...PropInputStyle, backgroundColor: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }} /><p style={{ fontSize: '0.65rem', color: '#9ca3af', marginTop: '4px' }}>Customize the text that the widget saves if accepted.</p></div>
                  </>
                ) : selectedField.type === 'checklist' ? (
                  <>
                    <div>
                      <label style={{ ...PropLabelStyle, color: 'white' }}>Checklist Items</label>
                      <textarea value={selectedField.options} onChange={(e) => updateField(selectedField.id, { options: e.target.value })} style={{ ...PropInputStyle, backgroundColor: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)', height: '120px', resize: 'none' }} />
                      <p style={{ fontSize: '0.65rem', color: '#9ca3af', marginTop: '4px' }}>Enter each item in a single line.</p>
                    </div>
                    <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <label style={{ ...PropLabelStyle, color: 'white', margin: 0 }}>Hide unchecked items</label>
                        <div onClick={() => updateField(selectedField.id, { hideUncheckedItems: !selectedField.hideUncheckedItems })} style={{ width: '44px', height: '24px', backgroundColor: selectedField.hideUncheckedItems ? '#f97316' : 'rgba(255,255,255,0.1)', borderRadius: '4px', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: selectedField.hideUncheckedItems ? 'flex-end' : 'flex-start' }}><div style={{ width: '18px', height: '18px', backgroundColor: 'white', borderRadius: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><GripVertical size={12} color="#cbd5e1" /></div></div>
                      </div>
                      <p style={{ fontSize: '0.65rem', color: '#9ca3af', marginTop: '8px' }}>This will hide the 'unchecked' items from the submission email.</p>
                    </div>
                    <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <label style={{ ...PropLabelStyle, color: 'white', margin: 0 }}>Add Other Field</label>
                        <div onClick={() => updateField(selectedField.id, { showOtherField: !selectedField.showOtherField })} style={{ width: '44px', height: '24px', backgroundColor: selectedField.showOtherField ? '#f97316' : 'rgba(255,255,255,0.1)', borderRadius: '4px', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: selectedField.showOtherField ? 'flex-end' : 'flex-start' }}><div style={{ width: '18px', height: '18px', backgroundColor: 'white', borderRadius: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><GripVertical size={12} color="#cbd5e1" /></div></div>
                      </div>
                    </div>
                    <div>
                      <label style={{ ...PropLabelStyle, color: 'white' }}>Other Text</label>
                      <input type="text" value={selectedField.otherOptionText} onChange={(e) => updateField(selectedField.id, { otherOptionText: e.target.value })} style={{ ...PropInputStyle, backgroundColor: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }} />
                      <p style={{ fontSize: '0.65rem', color: '#9ca3af', marginTop: '4px' }}>Customize the other field placeholder text.</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label style={{ ...PropLabelStyle, color: 'white' }}>Values</label>
                      <textarea value={selectedField.options} onChange={(e) => updateField(selectedField.id, { options: e.target.value })} style={{ ...PropInputStyle, backgroundColor: '#374151', color: 'white', border: '1px solid rgba(255,255,255,0.1)', height: '120px', resize: 'none', fontFamily: 'monospace' }} />
                      <p style={{ fontSize: '0.65rem', color: '#9ca3af', marginTop: '12px', lineHeight: '1.4' }}>
                        Caution: Please do not add too many entries. If you have too many, your form might crash or stop working. * Nesting (indenting) creates a parent-child relationship between dropdown lists. * You can nest lists as deeply as you want and use as many indentation spaces per line as you want. * A single dot (.) stands for an empty value. * An asterisk (*) before a value means the child dropdown is required, but it affects only the direct descendant.
                      </p>
                    </div>
                    <div style={{ marginTop: '20px' }}>
                      <label style={{ ...PropLabelStyle, color: 'white' }}>Separator (Optional)</label>
                      <input type="text" value={selectedField.separator} onChange={(e) => updateField(selectedField.id, { separator: e.target.value })} style={{ ...PropInputStyle, backgroundColor: '#374151', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }} />
                      <p style={{ fontSize: '0.65rem', color: '#9ca3af', marginTop: '8px', lineHeight: '1.4' }}>
                        A separator separates values in a submitted form. (If you leave this field empty, values will be shown on separate lines.) Your separator should be different from your dropdown values
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
            <div style={{ padding: '16px 24px', backgroundColor: '#374151', display: 'flex', justifyContent: 'space-between', gap: '12px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              <button onClick={() => setIsWidgetModalOpen(false)} style={{ padding: '10px 24px', border: 'none', borderRadius: '4px', backgroundColor: '#e5e7eb', color: '#4b5563', fontWeight: '700', cursor: 'pointer' }}>CLOSE</button>
              <button onClick={() => setIsWidgetModalOpen(false)} style={{ padding: '10px 24px', border: 'none', borderRadius: '4px', backgroundColor: '#0085ff', color: 'white', fontWeight: '700', cursor: 'pointer' }}>UPDATE</button>
            </div>
          </div>
        </div>
      )}
      </div>

      {/* Icon Picker Modal */}
      {isIconModalOpen && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(17, 24, 39, 0.7)', backdropFilter: 'blur(4px)', zIndex: 1100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '20px', width: '100%', maxWidth: '600px', maxHeight: '80vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
            <div style={{ padding: '20px 32px', borderBottom: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff' }}>
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#111827', margin: 0 }}>Choose Icon</h2>
                <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: 0 }}>Select an icon for your {activeIconTarget?.type}</p>
              </div>
              <button onClick={() => { setIsIconModalOpen(false); setActiveIconTarget(null); }} style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer' }}><X size={20} /></button>
            </div>
            <div style={{ padding: '16px 32px', borderBottom: '1px solid #f3f4f6', backgroundColor: '#fafafa' }}>
              <div style={{ position: 'relative' }}>
                <Search size={16} color="#9ca3af" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                <input 
                  type="text" 
                  placeholder="Search icons..." 
                  value={iconSearchTerm}
                  onChange={(e) => {
                    setIconSearchTerm(e.target.value);
                    setIconDisplayCount(60);
                  }}
                  style={{ 
                    width: '100%', 
                    padding: '10px 12px 10px 36px', 
                    border: '1px solid #e5e7eb', 
                    borderRadius: '10px',
                    fontSize: '0.875rem',
                    outline: 'none',
                    transition: 'border-color 0.2s'
                  }} 
                  onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                  onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                />
              </div>
            </div>
            <div 
              onScroll={(e) => {
                const target = e.currentTarget;
                if (target.scrollHeight - target.scrollTop <= target.clientHeight + 100) {
                  setIconDisplayCount(prev => prev + 60);
                }
              }}
              style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))', gap: '12px' }}
            >
              {Object.keys(LUCIDE_ICONS)
                .filter(name => name.toLowerCase().includes(iconSearchTerm.toLowerCase()))
                .slice(0, iconDisplayCount)
                .map((iconName) => (
                <div 
                  key={iconName}
                  onClick={() => {
                    if (activeIconTarget?.type === 'screen') {
                      updateScreenIcon(activeIconTarget.id, iconName);
                    } else if (activeIconTarget?.type === 'section') {
                      updateSectionIcon(activeIconTarget.id, iconName);
                    } else if (activeIconTarget?.type === 'field') {
                      updateField(activeIconTarget.id, { icon: iconName });
                      setIsIconModalOpen(false);
                      setActiveIconTarget(null);
                    }
                  }}
                  style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    gap: '8px', 
                    padding: '16px 8px', 
                    borderRadius: '12px', 
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    backgroundColor: '#fff',
                    border: '1px solid #f1f5f9'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#f0fdf4';
                    e.currentTarget.style.borderColor = '#dcfce7';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#fff';
                    e.currentTarget.style.borderColor = '#f1f5f9';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {React.createElement(LUCIDE_ICONS[iconName], { size: 24, color: "#64748b" })}
                  <span style={{ fontSize: '0.65rem', color: '#64748b', fontWeight: '500', textAlign: 'center', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%' }}>{iconName}</span>
                </div>
              ))}
              {Object.keys(LUCIDE_ICONS).filter(name => name.toLowerCase().includes(iconSearchTerm.toLowerCase())).length === 0 && (
                <div style={{ gridColumn: '1 / -1', padding: '40px', textAlign: 'center', color: '#9ca3af' }}>
                  <Search size={32} style={{ marginBottom: '12px', opacity: 0.5 }} />
                  <p>No icons found matching "{iconSearchTerm}"</p>
                </div>
              )}
              {Object.keys(LUCIDE_ICONS).filter(name => name.toLowerCase().includes(iconSearchTerm.toLowerCase())).length > iconDisplayCount && (
                <div style={{ gridColumn: '1 / -1', padding: '20px', textAlign: 'center' }}>
                  <button 
                    onClick={() => setIconDisplayCount(prev => prev + 60)}
                    style={{ padding: '8px 24px', backgroundColor: '#f1f5f9', border: 'none', borderRadius: '8px', color: '#64748b', fontSize: '0.8rem', fontWeight: '700', cursor: 'pointer' }}
                  >
                    Loading more icons...
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      
      {/* Preview Modal */}
      {isPreviewOpen && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(17, 24, 39, 0.7)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '20px', width: '100%', maxWidth: '1000px', height: '100%', maxHeight: '90vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
            <div style={{ padding: '20px 32px', borderBottom: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '40px', height: '40px', backgroundColor: '#f0fdf4', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Eye size={22} color="#16a34a" />
                </div>
                <div>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#111827', margin: 0 }}>Form Preview</h2>
                  <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: 0 }}>Live visualization of your form structure</p>
                </div>
              </div>
              <button onClick={() => setIsPreviewOpen(false)} style={{ background: '#f3f4f6', border: 'none', color: '#4b5563', cursor: 'pointer', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}><X size={18} /></button>
            </div>
            
            <div style={{ flex: 1, overflowY: 'auto', padding: '40px', backgroundColor: '#f8fafc' }}>
              <div style={{ maxWidth: '800px', margin: '0 auto', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.06)', padding: '60px', border: '1px solid #e2e8f0' }}>
                <div style={{ marginBottom: '48px', textAlign: 'center' }}>
                  <h1 style={{ fontSize: '2.25rem', fontWeight: '900', color: '#111827', marginBottom: '12px' }}>{screens[previewScreenIndex].name}</h1>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '24px' }}>
                    {screens.map((_, i) => (
                      <div key={i} style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: i === previewScreenIndex ? 'var(--primary)' : '#e2e8f0' }} />
                    ))}
                  </div>
                  <div style={{ width: '60px', height: '4px', backgroundColor: 'var(--primary)', margin: '0 auto', borderRadius: '2px' }} />
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
                  {screens[previewScreenIndex].sections.map(section => (
                    <div key={section.id}>
                      {section.title && (
                        <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1e293b', borderBottom: '2px solid #f1f5f9', paddingBottom: '12px', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                          {section.icon && LUCIDE_ICONS[section.icon] ? (
                            React.createElement(LUCIDE_ICONS[section.icon], { size: 18, color: "var(--primary)" })
                          ) : (
                            <Layout size={18} color="#94a3b8" />
                          )}
                          {section.title}
                        </h3>
                      )}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px 24px' }}>
                        {section.fields.map(field => (
                          <div key={field.id} title={field.hoverText} style={{ width: (field.shrink && !field.moveToNewLine) ? 'calc(50% - 12px)' : '100%', minWidth: field.shrink ? '280px' : '100%', clear: field.moveToNewLine ? 'both' : 'none' }}>
                            {field.type !== 'heading' && field.type !== 'divider' && field.showLabel !== false && (
                              <label style={{ display: 'flex', alignItems: 'center', fontSize: '0.9rem', fontWeight: '700', color: '#334155', marginBottom: '10px' }}>
                                {renderLabelIcon(field)}
                                <span>{field.label}</span> {field.required && <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: '700', marginLeft: '2px', position: 'relative', top: '-4px' }}>*</span>}
                              </label>
                            )}
                            {renderPreviewField(field)}
                            {field.subheader && field.type !== 'heading' && (
                              <p style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '8px', fontStyle: 'italic' }}>{field.subheader}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div style={{ marginTop: '64px', borderTop: '2px solid #f1f5f9', paddingTop: '40px', display: 'flex', justifyContent: 'space-between', gap: '20px' }}>
                  {previewScreenIndex > 0 ? (
                    <button onClick={() => setPreviewScreenIndex(prev => prev - 1)} className="btn btn-secondary" style={{ padding: '12px 32px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <ChevronLeft size={18} /> Previous
                    </button>
                  ) : <div></div>}
                  
                  {previewScreenIndex < screens.length - 1 ? (
                    <button onClick={() => setPreviewScreenIndex(prev => prev + 1)} className="btn btn-primary" style={{ padding: '12px 48px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      Next <ChevronRight size={18} />
                    </button>
                  ) : (
                    <button onClick={() => setIsPreviewOpen(false)} className="btn btn-primary" style={{ padding: '14px 60px', fontSize: '1rem', fontWeight: '700', borderRadius: '10px', boxShadow: '0 10px 15px -3px rgba(34, 197, 94, 0.2)' }}>
                      Submit Form
                    </button>
                  )}
                </div>
              </div>
            </div>
            
            <div style={{ padding: '20px 32px', borderTop: '1px solid #f3f4f6', display: 'flex', justifyContent: 'flex-end', backgroundColor: '#fff', gap: '12px' }}>
              <div style={{ marginRight: 'auto', display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '0.85rem' }}>
                <Monitor size={16} /> Desktop View
              </div>
              <button onClick={() => setIsPreviewOpen(false)} style={{ padding: '10px 24px', backgroundColor: '#f1f5f9', border: 'none', borderRadius: '8px', color: '#475569', fontWeight: '700', cursor: 'pointer' }}>Close Preview</button>
              <button onClick={() => setIsPreviewOpen(false)} className="btn btn-primary" style={{ padding: '10px 32px' }}>Print Form</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ActionButtonStyle: React.CSSProperties = { width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)', transition: 'all 0.2s' } as any;
const sectionHeaderStyle: React.CSSProperties = { fontSize: '0.75rem', fontWeight: '800', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em' };
const toggleBtnStyle: React.CSSProperties = { background: '#f3f4f6', border: 'none', color: '#6b7280', cursor: 'pointer', width: '24px', height: '24px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' };
const closeBtnStyle: React.CSSProperties = { background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', padding: '4px' };
const ElementBtnStyle: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: '4px', backgroundColor: 'transparent', cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left', width: '100%', border: 'none' } as any;
const FieldRowStyle: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', backgroundColor: '#f9fafb', border: '1px solid #f3f4f6', borderRadius: '8px', transition: 'all 0.2s' };
const DummyInputStyle: React.CSSProperties = { width: '100%', padding: '8px 12px', border: '1px solid #e5e7eb', borderRadius: '6px', fontSize: '0.875rem', backgroundColor: 'white', pointerEvents: 'none', appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none' };
const PropLabelStyle: React.CSSProperties = { display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#374151', marginBottom: '8px' };
const PropInputStyle: React.CSSProperties = { width: '100%', padding: '10px 12px', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '0.875rem', outline: 'none' };
const HeadingInputStyle: React.CSSProperties = { border: 'none', background: 'none', fontSize: '1.5rem', fontWeight: '700', color: '#1f2937', padding: '0', margin: '0', width: '100%', outline: 'none' };
const SubheaderInputStyle: React.CSSProperties = { border: 'none', background: 'none', fontSize: '0.9rem', color: '#9ca3af', padding: '0', margin: '0', width: '100%', outline: 'none' };
const SmallSubLabelStyle: React.CSSProperties = { border: 'none', background: 'none', fontSize: '0.7rem', color: '#9ca3af', padding: '4px 0', margin: '0', width: '100%', outline: 'none' };

export default FormBuilder;
