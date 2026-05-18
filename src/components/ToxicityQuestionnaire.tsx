import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { jsPDF } from 'jspdf';
import { baseUrl } from '../lib/base-url';
import { DevLinkProvider } from '../site-components/DevLinkProvider';
import '../site-components/global.css';

interface Symptom {
  id: string;
  label: string;
}

interface QuestionnaireData {
  name: string;
  email: string;
  // Digestive Systems
  nausea: string;
  diarrhea: string;
  constipation: string;
  bloating: string;
  belching: string;
  heartburn: string;
  // Ears
  itchyEars: string;
  earaches: string;
  drainage: string;
  ringing: string;
  // Emotions
  moodSwings: string;
  anxiety: string;
  anger: string;
  depression: string;
  despair: string;
  uncaring: string;
  // Energy / Activity
  fatigue: string;
  hyperactivity: string;
  restlessness: string;
  insomnia: string;
  startled: string;
  // Eyes
  wateryEyes: string;
  swollenEyelids: string;
  darkCircles: string;
  blurredVision: string;
  // Head
  headaches: string;
  faintness: string;
  dizziness: string;
  pressure: string;
  // Lungs
  chestCongestion: string;
  asthma: string;
  shortnessOfBreath: string;
  difficultyBreathing: string;
  // Mind
  poorMemory: string;
  confusion: string;
  poorConcentration: string;
  poorCoordination: string;
  difficultyDecisions: string;
  stuttering: string;
  slurredSpeech: string;
  learningDisabilities: string;
  // Mouth / Throat
  chronicCoughing: string;
  gagging: string;
  swollenTongue: string;
  cankerSores: string;
  // Nose
  stuffyNose: string;
  sinusProblems: string;
  hayFever: string;
  sneezingAttacks: string;
  excessiveMucous: string;
  // Skin
  acne: string;
  hives: string;
  hairLoss: string;
  flushing: string;
  excessiveSweating: string;
  // Heart
  skippedHeartbeats: string;
  rapidHeartbeats: string;
  chestPain: string;
  // Joints / Muscles
  jointPain: string;
  stiffness: string;
  musclePain: string;
  backAches: string;
  weakness: string;
  // Weight
  bingeEating: string;
  cravings: string;
  excessiveWeight: string;
  compulsiveEating: string;
  waterRetention: string;
  underweight: string;
  // Other
  frequentIllness: string;
  frequentUrination: string;
  leakyBladder: string;
  genitalItch: string;
  // Section II: Risk of Exposure
  strongChemicals: string;
  pesticides: string;
  insectTreatment: string;
  dustSmoke: string;
  cosmetics: string;
  fumes: string;
  nonOrganicFoods: string;
  // Health Change Questions
  healthChangeHome: string;
  healthChangeJob: string;
  // Yes/No Questions
  waterPurification: string;
  indoorPets: string;
  airPurification: string;
  occupationRisk: string;
}

const digestiveSymptoms = [
  { id: 'nausea', label: 'Nausea and/or vomiting' },
  { id: 'diarrhea', label: 'Diarrhea' },
  { id: 'constipation', label: 'Constipation' },
  { id: 'bloating', label: 'Bloated feeling' },
  { id: 'belching', label: 'Belching and/or passing gas' },
  { id: 'heartburn', label: 'Heartburn' }
];

const earsSymptoms = [
  { id: 'itchyEars', label: 'Itchy ears' },
  { id: 'earaches', label: 'Earaches or ear infections' },
  { id: 'drainage', label: 'Drainage from ear' },
  { id: 'ringing', label: 'Ringing in ears or hearing loss' }
];

const emotionsSymptoms = [
  { id: 'moodSwings', label: 'Mood swings' },
  { id: 'anxiety', label: 'Anxiety, fear, or nervousness' },
  { id: 'anger', label: 'Anger, irritability' },
  { id: 'depression', label: 'Depression' },
  { id: 'despair', label: 'Sense of despair' },
  { id: 'uncaring', label: 'Uncaring or disinterested' }
];

const energySymptoms = [
  { id: 'fatigue', label: 'Fatigue or sluggishness' },
  { id: 'hyperactivity', label: 'Hyperactivity' },
  { id: 'restlessness', label: 'Restlessness' },
  { id: 'insomnia', label: 'Insomnia' },
  { id: 'startled', label: 'Startled awake at night' }
];

const eyesSymptoms = [
  { id: 'wateryEyes', label: 'Watery or itchy eyes' },
  { id: 'swollenEyelids', label: 'Swollen, reddened, or sticky eyelids' },
  { id: 'darkCircles', label: 'Dark circles under eyes' },
  { id: 'blurredVision', label: 'Blurred or tunnel vision' }
];

const headSymptoms = [
  { id: 'headaches', label: 'Headaches' },
  { id: 'faintness', label: 'Faintness' },
  { id: 'dizziness', label: 'Dizziness' },
  { id: 'pressure', label: 'Pressure' }
];

const lungsSymptoms = [
  { id: 'chestCongestion', label: 'Chest congestion' },
  { id: 'asthma', label: 'Asthma or bronchitis' },
  { id: 'shortnessOfBreath', label: 'Shortness of breath' },
  { id: 'difficultyBreathing', label: 'Difficulty breathing' }
];

const mindSymptoms = [
  { id: 'poorMemory', label: 'Poor memory' },
  { id: 'confusion', label: 'Confusion' },
  { id: 'poorConcentration', label: 'Poor concentration' },
  { id: 'poorCoordination', label: 'Poor coordination' },
  { id: 'difficultyDecisions', label: 'Difficulty making decisions' },
  { id: 'stuttering', label: 'Stuttering, stammering' },
  { id: 'slurredSpeech', label: 'Slurred speech' },
  { id: 'learningDisabilities', label: 'Learning disabilities' }
];

const mouthSymptoms = [
  { id: 'chronicCoughing', label: 'Chronic coughing' },
  { id: 'gagging', label: 'Gagging or frequent need to clear throat' },
  { id: 'swollenTongue', label: 'Swollen or discolored tongue, gums, lips' },
  { id: 'cankerSores', label: 'Canker sores' }
];

const noseSymptoms = [
  { id: 'stuffyNose', label: 'Stuffy nose' },
  { id: 'sinusProblems', label: 'Sinus problems' },
  { id: 'hayFever', label: 'Hay fever' },
  { id: 'sneezingAttacks', label: 'Sneezing attacks' },
  { id: 'excessiveMucous', label: 'Excessive mucous' }
];

const skinSymptoms = [
  { id: 'acne', label: 'Acne' },
  { id: 'hives', label: 'Hives, rashes, or dry skin' },
  { id: 'hairLoss', label: 'Hair loss' },
  { id: 'flushing', label: 'Flushing' },
  { id: 'excessiveSweating', label: 'Excessive sweating' }
];

const heartSymptoms = [
  { id: 'skippedHeartbeats', label: 'Skipped heartbeats' },
  { id: 'rapidHeartbeats', label: 'Rapid heartbeats' },
  { id: 'chestPain', label: 'Chest pain' }
];

const jointsSymptoms = [
  { id: 'jointPain', label: 'Pain or aches in joints' },
  { id: 'stiffness', label: 'Stiffness or limited movement' },
  { id: 'musclePain', label: 'Pain or aches in muscles' },
  { id: 'backAches', label: 'Recurrent back aches' },
  { id: 'weakness', label: 'Feeling of weakness or tiredness' }
];

const weightSymptoms = [
  { id: 'bingeEating', label: 'Binge eating or drinking' },
  { id: 'cravings', label: 'Craving certain foods' },
  { id: 'excessiveWeight', label: 'Excessive weight' },
  { id: 'compulsiveEating', label: 'Compulsive eating' },
  { id: 'waterRetention', label: 'Water retention' },
  { id: 'underweight', label: 'Underweight' }
];

const otherSymptoms = [
  { id: 'frequentIllness', label: 'Frequent illness' },
  { id: 'frequentUrination', label: 'Frequent or urgent urination' },
  { id: 'leakyBladder', label: 'Leaky bladder' },
  { id: 'genitalItch', label: 'Genital itch, discharge' }
];

const exposureSymptoms = [
  { id: 'strongChemicals', label: 'How often are strong chemicals used in your home?' },
  { id: 'pesticides', label: 'How often are pesticides used in your home?' },
  { id: 'insectTreatment', label: 'How often do you have your home treated for insects?' },
  { id: 'dustSmoke', label: 'How often are you exposed to dust, tobacco smoke, or incense?' },
  { id: 'cosmetics', label: 'How often are you exposed to cosmetics (nail polish, perfume, etc)?' },
  { id: 'fumes', label: 'How often are you exposed to diesel or gasoline fumes?' },
  { id: 'nonOrganicFoods', label: 'How often do you consume non-organic foods?' }
];

const healthChangeSymptoms = [
  { id: 'healthChangeHome', label: 'Have you noticed any negative change in your health since you moved into your home or apartment?' },
  { id: 'healthChangeJob', label: 'Have you noticed any change in your health since you started your new job?' }
];

const yesNoSymptoms = [
  { id: 'waterPurification', label: 'Do you have a water purification system in your home?' },
  { id: 'indoorPets', label: 'Do you have any indoor pets?' },
  { id: 'airPurification', label: 'Do you have an air purification system in your home?' },
  { id: 'occupationRisk', label: 'Are you a dentist, painter, farm worker, or construction worker?' }
];

const scoreOptions = [
  { value: '0', label: '0' },
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
  { value: '4', label: '4' }
];

const exposureScoreOptions = [
  { value: '0', label: '0' },
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
  { value: '4', label: '4' }
];

const healthChangeScoreOptions = [
  { value: '0', label: '0' },
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3' }
];

const yesNoScoreOptions = [
  { value: 'no', label: 'No' },
  { value: 'yes', label: 'Yes' }
];

type SectionType = 'userInfo' | 'head' | 'eyes' | 'ears' | 'nose' | 'mouth' | 'skin' | 'heart' | 'lungs' | 'digestive' | 'joints' | 'weight' | 'energy' | 'mind' | 'emotions' | 'other' | 'exposure' | 'healthChange' | 'yesNo';

export default function ToxicityQuestionnaire() {
  const [currentSection, setCurrentSection] = useState<SectionType>('userInfo');
  const [formData, setFormData] = useState<QuestionnaireData>({
    name: '',
    email: '',
    nausea: '',
    diarrhea: '',
    constipation: '',
    bloating: '',
    belching: '',
    heartburn: '',
    itchyEars: '',
    earaches: '',
    drainage: '',
    ringing: '',
    moodSwings: '',
    anxiety: '',
    anger: '',
    depression: '',
    despair: '',
    uncaring: '',
    fatigue: '',
    hyperactivity: '',
    restlessness: '',
    insomnia: '',
    startled: '',
    wateryEyes: '',
    swollenEyelids: '',
    darkCircles: '',
    blurredVision: '',
    headaches: '',
    faintness: '',
    dizziness: '',
    pressure: '',
    chestCongestion: '',
    asthma: '',
    shortnessOfBreath: '',
    difficultyBreathing: '',
    poorMemory: '',
    confusion: '',
    poorConcentration: '',
    poorCoordination: '',
    difficultyDecisions: '',
    stuttering: '',
    slurredSpeech: '',
    learningDisabilities: '',
    chronicCoughing: '',
    gagging: '',
    swollenTongue: '',
    cankerSores: '',
    stuffyNose: '',
    sinusProblems: '',
    hayFever: '',
    sneezingAttacks: '',
    excessiveMucous: '',
    acne: '',
    hives: '',
    hairLoss: '',
    flushing: '',
    excessiveSweating: '',
    skippedHeartbeats: '',
    rapidHeartbeats: '',
    chestPain: '',
    jointPain: '',
    stiffness: '',
    musclePain: '',
    backAches: '',
    weakness: '',
    bingeEating: '',
    cravings: '',
    excessiveWeight: '',
    compulsiveEating: '',
    waterRetention: '',
    underweight: '',
    frequentIllness: '',
    frequentUrination: '',
    leakyBladder: '',
    genitalItch: '',
    strongChemicals: '',
    pesticides: '',
    insectTreatment: '',
    dustSmoke: '',
    cosmetics: '',
    fumes: '',
    nonOrganicFoods: '',
    healthChangeHome: '',
    healthChangeJob: '',
    waterPurification: '',
    indoorPets: '',
    airPurification: '',
    occupationRisk: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [emailStatus, setEmailStatus] = useState<'sending' | 'sent' | 'error'>('sending');
  const [emailError, setEmailError] = useState<string>('');
  const firstQuestionRef = useRef<HTMLDivElement>(null);

  // Scroll to first question when section changes (except for yesNo section and userInfo)
  useEffect(() => {
    if (currentSection !== 'userInfo' && currentSection !== 'yesNo' && firstQuestionRef.current) {
      setTimeout(() => {
        firstQuestionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const firstRadio = firstQuestionRef.current?.querySelector('button[role="radio"]') as HTMLButtonElement;
        if (firstRadio) {
          firstRadio.focus();
        }
      }, 100);
    }
  }, [currentSection]);

  const handleSymptomChange = (symptomId: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [symptomId]: value
    }));
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailChange = (email: string) => {
    setFormData({ ...formData, email });
    if (email && !validateEmail(email)) {
      setEmailError('Please enter a valid email address');
    } else {
      setEmailError('');
    }
  };

  const calculateSectionTotal = () => {
    const sections = [
      digestiveSymptoms, earsSymptoms, emotionsSymptoms, energySymptoms,
      eyesSymptoms, headSymptoms, lungsSymptoms, mindSymptoms,
      mouthSymptoms, noseSymptoms, skinSymptoms, heartSymptoms,
      jointsSymptoms, weightSymptoms, otherSymptoms
    ];
    
    let total = 0;
    sections.forEach(section => {
      section.forEach(symptom => {
        const value = formData[symptom.id as keyof QuestionnaireData];
        total += value ? parseInt(value as string) : 0;
      });
    });
    
    return total;
  };

  const calculateSectionIITotal = () => {
    let total = 0;
    
    exposureSymptoms.forEach(symptom => {
      const value = formData[symptom.id as keyof QuestionnaireData];
      total += value ? parseInt(value as string) : 0;
    });
    
    healthChangeSymptoms.forEach(symptom => {
      const value = formData[symptom.id as keyof QuestionnaireData];
      total += value ? parseInt(value as string) : 0;
    });
    
    yesNoSymptoms.forEach(symptom => {
      const value = formData[symptom.id as keyof QuestionnaireData];
      if (value === 'yes') {
        total += 1;
      }
    });
    
    return total;
  };

  const calculateGrandTotal = () => {
    return calculateSectionTotal() + calculateSectionIITotal();
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    const pageHeight = doc.internal.pageSize.height;
    const pageWidth = doc.internal.pageSize.width;
    let yPosition = 20;
    
    const pdfData = {
      formData: formData,
      sectionITotal: calculateSectionTotal(),
      sectionIITotal: calculateSectionIITotal(),
      grandTotal: calculateGrandTotal(),
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('toxicityQuestionnaireData', JSON.stringify(pdfData));
    
    const addCompactTable = (headers: string[], data: string[][], startY: number, colWidths: number[], startX: number = 10) => {
      let currentY = startY;
      
      doc.setFillColor(168, 126, 114);
      doc.rect(startX, currentY, colWidths[0] + colWidths[1], 5, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(7);
      doc.setFont('helvetica', 'bold');
      
      doc.text(headers[0], startX + 1, currentY + 3.5);
      doc.text(headers[1], startX + colWidths[0] + 1, currentY + 3.5);
      
      currentY += 5;

      doc.setTextColor(0, 0, 0);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6);
      
      data.forEach((row, index) => {
        if (index % 2 === 0) {
          doc.setFillColor(250, 250, 250);
          doc.rect(startX, currentY, colWidths[0] + colWidths[1], 4.5, 'F');
        }

        doc.setDrawColor(220, 220, 220);
        doc.setLineWidth(0.1);
        doc.rect(startX, currentY, colWidths[0], 4.5, 'S');
        doc.rect(startX + colWidths[0], currentY, colWidths[1], 4.5, 'S');

        const maxChars = Math.floor(colWidths[0] / 1.2);
        const truncatedText = row[0].length > maxChars ? row[0].substring(0, maxChars - 3) + '...' : row[0];
        doc.text(truncatedText, startX + 1, currentY + 3);
        doc.text(row[1], startX + colWidths[0] + 1, currentY + 3);
        
        currentY += 4.5;
      });

      return currentY;
    };

    doc.setFillColor(84, 82, 131);
    doc.rect(0, 0, pageWidth, 15, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Toxicity Questionnaire Results', pageWidth / 2, 10, { align: 'center' });
    doc.setTextColor(0, 0, 0);
    
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    const currentDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    doc.text(`${formData.name} | ${formData.email} | by Iris Wellness Center | ${currentDate}`, pageWidth / 2, 20, { align: 'center' });
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('SECTION I: SYMPTOMS', 10, 26);
    
    yPosition = 29;
    const col1Width = 60;
    const col2Width = 10;
    
    const allSectionISymptoms = [
      { title: 'Digestive', symptoms: digestiveSymptoms },
      { title: 'Ears', symptoms: earsSymptoms },
      { title: 'Emotions', symptoms: emotionsSymptoms },
      { title: 'Energy/Activity', symptoms: energySymptoms },
      { title: 'Eyes', symptoms: eyesSymptoms },
      { title: 'Head', symptoms: headSymptoms },
      { title: 'Lungs', symptoms: lungsSymptoms },
      { title: 'Mind', symptoms: mindSymptoms },
      { title: 'Mouth/Throat', symptoms: mouthSymptoms },
      { title: 'Nose', symptoms: noseSymptoms },
      { title: 'Skin', symptoms: skinSymptoms },
      { title: 'Heart', symptoms: heartSymptoms },
      { title: 'Joints/Muscle', symptoms: jointsSymptoms },
      { title: 'Weight', symptoms: weightSymptoms },
      { title: 'Other', symptoms: otherSymptoms }
    ];
    
    const leftColumnX = 10;
    const rightColumnX = 110;
    let leftY = yPosition;
    let rightY = yPosition;
    let useLeftColumn = true;
    
    allSectionISymptoms.forEach((section) => {
      const tableData: string[][] = [];
      let sectionTotal = 0;
      
      section.symptoms.forEach(symptom => {
        const value = formData[symptom.id as keyof QuestionnaireData];
        const scoreValue = value || '0';
        sectionTotal += value ? parseInt(value as string) : 0;
        tableData.push([symptom.label, scoreValue]);
      });
      
      const currentX = useLeftColumn ? leftColumnX : rightColumnX;
      const currentY = useLeftColumn ? leftY : rightY;
      
      doc.setFontSize(8);
      doc.setFont('helvetica', 'bold');
      doc.text(section.title, currentX, currentY);
      
      const newY = addCompactTable(['Symptom', 'Score'], tableData, currentY + 1, [col1Width, col2Width], currentX);
      
      doc.setFontSize(7);
      doc.setFont('helvetica', 'bold');
      doc.text(`Total: ${sectionTotal}`, currentX, newY + 3);
      
      if (useLeftColumn) {
        leftY = newY + 6;
      } else {
        rightY = newY + 6;
      }
      
      if (useLeftColumn && leftY >= 250) {
        useLeftColumn = false;
      } else if (!useLeftColumn && rightY >= 250) {
        useLeftColumn = true;
      }
    });
    
    doc.addPage();
    yPosition = 15;
    
    const sectionITotal = calculateSectionTotal();
    doc.setFillColor(168, 126, 114);
    doc.rect(10, yPosition, pageWidth - 20, 10, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text(`SECTION I TOTAL: ${sectionITotal}`, pageWidth / 2, yPosition + 6, { align: 'center' });
    doc.setTextColor(0, 0, 0);
    yPosition += 15;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('SECTION II: RISK OF EXPOSURE', 10, yPosition);
    yPosition += 5;
    
    doc.setFontSize(8);
    doc.text('Environmental Exposure', 10, yPosition);
    yPosition += 2;
    
    const exposureData: string[][] = [];
    let exposureTotal = 0;
    [
      { id: 'strongChemicals', label: 'Strong chemicals in home or work' },
      { id: 'pesticides', label: 'Pesticides' },
      { id: 'insectTreatment', label: 'Insect treatment inside or outside home' },
      { id: 'dustSmoke', label: 'Dust, smoke, or other particles' },
      { id: 'cosmetics', label: 'Cosmetics (nails, hair, skin care)' },
      { id: 'fumes', label: 'Diesel fumes' },
      { id: 'nonOrganicFoods', label: 'Non-organic foods' }
    ].forEach(item => {
      const value = formData[item.id as keyof QuestionnaireData];
      const scoreValue = value || '0';
      exposureTotal += value ? parseInt(scoreValue as string) : 0;
      exposureData.push([item.label, scoreValue]);
    });
    
    yPosition = addCompactTable(['Exposure Factor', 'Score'], exposureData, yPosition, [col1Width, col2Width], 10);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'bold');
    doc.text(`Total: ${exposureTotal}`, 10, yPosition + 3);
    yPosition += 8;
    
    doc.setFontSize(8);
    doc.text('Health Change', 10, yPosition);
    yPosition += 2;
    
    const healthChangeData: string[][] = [];
    let healthChangeTotal = 0;
    healthChangeSymptoms.forEach(symptom => {
      const value = formData[symptom.id as keyof QuestionnaireData];
      const scoreValue = value || '0';
      healthChangeTotal += value ? parseInt(scoreValue as string) : 0;
      healthChangeData.push([symptom.label, scoreValue]);
    });
    
    yPosition = addCompactTable(['Question', 'Score'], healthChangeData, yPosition, [col1Width, col2Width], 10);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'bold');
    doc.text(`Total: ${healthChangeTotal}`, 10, yPosition + 3);
    yPosition += 8;
    
    doc.setFontSize(8);
    doc.text('Additional Factors', 10, yPosition);
    yPosition += 2;
    
    const yesNoData: string[][] = [];
    let yesNoTotal = 0;
    yesNoSymptoms.forEach(symptom => {
      const value = formData[symptom.id as keyof QuestionnaireData];
      const scoreValue = value === 'yes' ? 'Yes' : 'No';
      if (value === 'yes') yesNoTotal += 1;
      yesNoData.push([symptom.label, scoreValue]);
    });
    
    yPosition = addCompactTable(['Question', 'Answer'], yesNoData, yPosition, [col1Width, col2Width], 10);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'bold');
    doc.text(`Yes Count: ${yesNoTotal}`, 10, yPosition + 3);
    yPosition += 10;
    
    const sectionIITotal = calculateSectionIITotal();
    doc.setFillColor(168, 126, 114);
    doc.rect(10, yPosition, pageWidth - 20, 10, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text(`SECTION II TOTAL: ${sectionIITotal}`, pageWidth / 2, yPosition + 6, { align: 'center' });
    yPosition += 15;
    
    const grandTotal = sectionITotal + sectionIITotal;
    doc.setFillColor(84, 82, 131);
    doc.rect(10, yPosition, pageWidth - 20, 15, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(14);
    doc.text(`GRAND TOTAL: ${grandTotal}`, pageWidth / 2, yPosition + 10, { align: 'center' });
    doc.setTextColor(0, 0, 0);
    
    return doc;
  };

  const handleSubmit = async () => {
    setEmailStatus('sending');
    
    const pdfData = {
      formData: formData,
      sectionITotal: calculateSectionTotal(),
      sectionIITotal: calculateSectionIITotal(),
      grandTotal: calculateGrandTotal(),
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('toxicityQuestionnaireData', JSON.stringify(pdfData));
    
    const doc = generatePDF();
    const pdfBase64 = doc.output('datauristring').split(',')[1];
    
    try {
      const response = await fetch(`${baseUrl}/api/send-report`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          pdfBase64: pdfBase64,
        }),
      });

      if (!response.ok) {
        console.error('Failed to send email');
        setEmailStatus('error');
      } else {
        setEmailStatus('sent');
      }
    } catch (error) {
      console.error('Error sending email:', error);
      setEmailStatus('error');
    }
    
    setIsSubmitted(true);
    setCurrentSection('userInfo');
  };

  const handleNext = () => {
    const sectionOrder: SectionType[] = ['userInfo', 'head', 'eyes', 'ears', 'nose', 'mouth', 'skin', 'heart', 'lungs', 'digestive', 'joints', 'weight', 'energy', 'mind', 'emotions', 'other', 'exposure', 'healthChange', 'yesNo'];
    const currentIndex = sectionOrder.indexOf(currentSection);
    if (currentIndex < sectionOrder.length - 1) {
      setCurrentSection(sectionOrder[currentIndex + 1]);
    }
  };

  const handleBack = () => {
    const sectionOrder: SectionType[] = ['userInfo', 'head', 'eyes', 'ears', 'nose', 'mouth', 'skin', 'heart', 'lungs', 'digestive', 'joints', 'weight', 'energy', 'mind', 'emotions', 'other', 'exposure', 'healthChange', 'yesNo'];
    const currentIndex = sectionOrder.indexOf(currentSection);
    if (currentIndex > 0) {
      setCurrentSection(sectionOrder[currentIndex - 1]);
    }
  };

  const renderSymptomGroup = (title: string, symptoms: Symptom[], isFirst: boolean = false) => (
    <div className="space-y-4" ref={isFirst ? firstQuestionRef : null}>
      <h3 className="text-lg font-semibold text-primary">{title}</h3>
      {symptoms.map((symptom) => (
        <div key={symptom.id} className="space-y-2">
          <Label htmlFor={symptom.id} className="text-sm">
            {symptom.label}
          </Label>
          <RadioGroup
            value={formData[symptom.id as keyof QuestionnaireData] as string || ''}
            onValueChange={(value) => handleSymptomChange(symptom.id, value)}
          >
            <div className="flex gap-4">
              {scoreOptions.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.value} id={`${symptom.id}-${option.value}`} />
                  <Label htmlFor={`${symptom.id}-${option.value}`}>{option.label}</Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </div>
      ))}
    </div>
  );

  const renderHealthChangeSymptom = (symptom: Symptom, isFirst: boolean = false) => (
    <div key={symptom.id} className="space-y-2" ref={isFirst ? firstQuestionRef : null}>
      <Label htmlFor={symptom.id} className="text-sm">
        {symptom.label}
      </Label>
      <RadioGroup
        value={formData[symptom.id as keyof QuestionnaireData] as string || ''}
        onValueChange={(value) => handleSymptomChange(symptom.id, value)}
      >
        <div className="flex gap-4">
          {healthChangeScoreOptions.map((option) => (
            <div key={option.value} className="flex items-center space-x-2">
              <RadioGroupItem value={option.value} id={`${symptom.id}-${option.value}`} />
              <Label htmlFor={`${symptom.id}-${option.value}`}>{option.label}</Label>
            </div>
          ))}
        </div>
      </RadioGroup>
    </div>
  );

  const renderExposureSymptom = (symptom: Symptom, isFirst: boolean = false) => (
    <div key={symptom.id} className="space-y-2" ref={isFirst ? firstQuestionRef : null}>
      <Label htmlFor={symptom.id} className="text-sm">
        {symptom.label}
      </Label>
      <RadioGroup
        value={formData[symptom.id as keyof QuestionnaireData] as string || ''}
        onValueChange={(value) => handleSymptomChange(symptom.id, value)}
      >
        <div className="flex gap-4">
          {exposureScoreOptions.map((option) => (
            <div key={option.value} className="flex items-center space-x-2">
              <RadioGroupItem value={option.value} id={`${symptom.id}-${option.value}`} />
              <Label htmlFor={`${symptom.id}-${option.value}`}>{option.label}</Label>
            </div>
          ))}
        </div>
      </RadioGroup>
    </div>
  );

  const renderYesNoSymptom = (symptom: Symptom) => (
    <div key={symptom.id} className="space-y-2">
      <Label htmlFor={symptom.id} className="text-sm">
        {symptom.label}
      </Label>
      <RadioGroup
        value={formData[symptom.id as keyof QuestionnaireData] as string || ''}
        onValueChange={(value) => handleSymptomChange(symptom.id, value)}
      >
        <div className="flex gap-4">
          {yesNoScoreOptions.map((option) => (
            <div key={option.value} className="flex items-center space-x-2">
              <RadioGroupItem value={option.value} id={`${symptom.id}-${option.value}`} />
              <Label htmlFor={`${symptom.id}-${option.value}`}>{option.label}</Label>
            </div>
          ))}
        </div>
      </RadioGroup>
    </div>
  );

  const isNextEnabled = () => {
    if (currentSection === 'userInfo') {
      return formData.name && formData.email && validateEmail(formData.email);
    }
    if (currentSection === 'head') {
      return headSymptoms.every(s => formData[s.id as keyof QuestionnaireData] !== '');
    }
    if (currentSection === 'eyes') {
      return eyesSymptoms.every(s => formData[s.id as keyof QuestionnaireData] !== '');
    }
    if (currentSection === 'ears') {
      return earsSymptoms.every(s => formData[s.id as keyof QuestionnaireData] !== '');
    }
    if (currentSection === 'nose') {
      return noseSymptoms.every(s => formData[s.id as keyof QuestionnaireData] !== '');
    }
    if (currentSection === 'mouth') {
      return mouthSymptoms.every(s => formData[s.id as keyof QuestionnaireData] !== '');
    }
    if (currentSection === 'skin') {
      return skinSymptoms.every(s => formData[s.id as keyof QuestionnaireData] !== '');
    }
    if (currentSection === 'heart') {
      return heartSymptoms.every(s => formData[s.id as keyof QuestionnaireData] !== '');
    }
    if (currentSection === 'lungs') {
      return lungsSymptoms.every(s => formData[s.id as keyof QuestionnaireData] !== '');
    }
    if (currentSection === 'digestive') {
      return digestiveSymptoms.every(s => formData[s.id as keyof QuestionnaireData] !== '');
    }
    if (currentSection === 'joints') {
      return jointsSymptoms.every(s => formData[s.id as keyof QuestionnaireData] !== '');
    }
    if (currentSection === 'weight') {
      return weightSymptoms.every(s => formData[s.id as keyof QuestionnaireData] !== '');
    }
    if (currentSection === 'energy') {
      return energySymptoms.every(s => formData[s.id as keyof QuestionnaireData] !== '');
    }
    if (currentSection === 'mind') {
      return mindSymptoms.every(s => formData[s.id as keyof QuestionnaireData] !== '');
    }
    if (currentSection === 'emotions') {
      return emotionsSymptoms.every(s => formData[s.id as keyof QuestionnaireData] !== '');
    }
    if (currentSection === 'other') {
      return otherSymptoms.every(s => formData[s.id as keyof QuestionnaireData] !== '');
    }
    if (currentSection === 'exposure') {
      return exposureSymptoms.every(s => formData[s.id as keyof QuestionnaireData] !== '');
    }
    if (currentSection === 'healthChange') {
      return healthChangeSymptoms.every(s => formData[s.id as keyof QuestionnaireData] !== '');
    }
    if (currentSection === 'yesNo') {
      return yesNoSymptoms.every(s => formData[s.id as keyof QuestionnaireData] !== '');
    }
    return false;
  };

  return (
    <DevLinkProvider>
      <div className="min-h-screen flex flex-col bg-background">
        {/* Main Content Area */}
        <main className="flex-1 w-full">
          <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="bg-[#545283] rounded-lg mb-6 py-4 px-6">
              <h1 className="text-3xl font-bold text-center !text-white">
                Toxicity Questionnaire
              </h1>
            </div>

            {currentSection !== 'userInfo' && formData.name && (
              <div className="mb-6 flex justify-between items-center">
                <p className="text-lg font-medium text-foreground">
                  {formData.name}
                </p>
                {currentSection === 'other' && (
                  <div className="bg-primary/10 border border-primary rounded-lg px-6 py-3">
                    <p className="text-sm font-medium text-muted-foreground">Section I Total</p>
                    <p className="text-3xl font-bold text-primary">{calculateSectionTotal()}</p>
                  </div>
                )}
              </div>
            )}

            <div className="space-y-6">
              {currentSection === 'userInfo' && !isSubmitted && (
                <>
                  <div className="bg-card border border-border rounded-lg p-6 space-y-4">
                    <h3 className="text-xl font-semibold text-foreground mb-4">Your Information</h3>
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1">
                          Name <span className="text-destructive">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                          placeholder="Enter your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">
                          Email <span className="text-destructive">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleEmailChange(e.target.value)}
                          className={`w-full px-4 py-2 border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring ${
                            emailError ? 'border-destructive' : 'border-input'
                          }`}
                          placeholder="Enter your email"
                        />
                        {emailError && (
                          <p className="mt-1 text-sm text-destructive">{emailError}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {['head', 'eyes', 'ears', 'nose', 'mouth', 'skin', 'heart', 'lungs', 'digestive', 'joints', 'weight', 'energy', 'mind', 'emotions', 'other'].includes(currentSection) && (
                <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Section I: Symptoms</h3>
                    <p className="text-sm text-muted-foreground">
                      Rate each of the following symptoms based upon your typical health profile for the past 90 days.
                    </p>
                  </div>
                  <div className="bg-muted/50 border border-border rounded-lg p-4">
                    <h4 className="text-sm font-semibold text-foreground mb-3">Scoring Guide:</h4>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex justify-between">
                        <span className="font-medium">0</span>
                        <span>Never or almost never</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">1</span>
                        <span>Occasionally, not severe</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">2</span>
                        <span>Occasionally, severe</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">3</span>
                        <span>Frequently, not severe</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">4</span>
                        <span>Frequently, severe</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentSection === 'digestive' && renderSymptomGroup('Digestive', digestiveSymptoms, true)}
              {currentSection === 'ears' && renderSymptomGroup('Ears', earsSymptoms, true)}
              {currentSection === 'emotions' && renderSymptomGroup('Emotions', emotionsSymptoms, true)}
              {currentSection === 'energy' && renderSymptomGroup('Energy/Activity', energySymptoms, true)}
              {currentSection === 'eyes' && renderSymptomGroup('Eyes', eyesSymptoms, true)}
              {currentSection === 'head' && renderSymptomGroup('Head', headSymptoms, true)}
              {currentSection === 'lungs' && renderSymptomGroup('Lungs', lungsSymptoms, true)}
              {currentSection === 'mind' && renderSymptomGroup('Mind', mindSymptoms, true)}
              {currentSection === 'mouth' && renderSymptomGroup('Mouth/Throat', mouthSymptoms, true)}
              {currentSection === 'nose' && renderSymptomGroup('Nose', noseSymptoms, true)}
              {currentSection === 'skin' && renderSymptomGroup('Skin', skinSymptoms, true)}
              {currentSection === 'heart' && renderSymptomGroup('Heart', heartSymptoms, true)}
              {currentSection === 'joints' && renderSymptomGroup('Joints/Muscle', jointsSymptoms, true)}
              {currentSection === 'weight' && renderSymptomGroup('Weight', weightSymptoms, true)}
              {currentSection === 'other' && renderSymptomGroup('Other', otherSymptoms, true)}

              {currentSection === 'exposure' && (
                <>
                  <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Section II: Risk of Exposure</h3>
                      <p className="text-sm text-muted-foreground">
                        Rate each situation based on your environmental profile for the past 120 days.
                      </p>
                    </div>
                    <div className="bg-muted/50 border border-border rounded-lg p-4">
                      <h4 className="text-sm font-semibold text-foreground mb-3">Scoring Guide:</h4>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex justify-between">
                          <span className="font-medium">0</span>
                          <span>Never</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium">1</span>
                          <span>Rarely</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium">2</span>
                          <span>Monthly</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium">3</span>
                          <span>Weekly</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium">4</span>
                          <span>Daily</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    {exposureSymptoms.map((symptom, index) => renderExposureSymptom(symptom, index === 0))}
                  </div>
                </>
              )}

              {currentSection === 'healthChange' && (
                <>
                  <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">Health Change</h3>
                      <p className="text-sm text-muted-foreground">
                        Rate changes you've experienced.
                      </p>
                    </div>
                    <div className="bg-muted/50 border border-border rounded-lg p-4">
                      <h4 className="text-sm font-semibold text-foreground mb-3">Scoring Guide:</h4>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex justify-between">
                          <span className="font-medium">0</span>
                          <span>No</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium">1</span>
                          <span>Mild Change</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium">2</span>
                          <span>Moderate Change</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium">3</span>
                          <span>Drastic Change</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    {healthChangeSymptoms.map((symptom, index) => renderHealthChangeSymptom(symptom, index === 0))}
                  </div>
                </>
              )}

              {currentSection === 'yesNo' && (
                <>
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-foreground mb-2">Additional Questions</h3>
                    <p className="text-sm text-muted-foreground">
                      Click yes or no button for questions below
                    </p>
                  </div>
                  <div className="space-y-6">
                    {yesNoSymptoms.map((symptom) => renderYesNoSymptom(symptom))}
                  </div>
                  <div className="mt-8 p-4 bg-muted rounded-lg border border-border">
                    <p className="text-sm text-foreground text-center">
                      Upon submission, you will receive your toxicity results. Please contact your health care professional for evaluation.
                    </p>
                  </div>
                </>
              )}
            </div>

            {!isSubmitted && (
              <div className="flex justify-between mt-8">
                {currentSection !== 'userInfo' && (
                  <Button onClick={handleBack} variant="outline">
                    Back
                  </Button>
                )}
                {currentSection === 'userInfo' && <div />}
                {isNextEnabled() && currentSection !== 'yesNo' && (
                  <Button onClick={handleNext}>
                    Next
                  </Button>
                )}
                {isNextEnabled() && currentSection === 'yesNo' && (
                  <Button onClick={handleSubmit} className="ml-auto">
                    Submit
                  </Button>
                )}
              </div>
            )}

            {isSubmitted && (
              <>
                <div className="mt-8 p-6 bg-primary/10 rounded-lg border border-primary text-center">
                  <h3 className="text-lg font-semibold mb-2 text-primary">Form Submitted Successfully!</h3>
                  <p className="text-foreground">Your toxicity questionnaire has been submitted.</p>
                  
                  {emailStatus === 'sending' && (
                    <div className="mt-4 flex items-center justify-center gap-2 text-muted-foreground">
                      <div className="animate-spin h-5 w-5 border-2 border-primary border-t-transparent rounded-full"></div>
                      <p>Sending email...</p>
                    </div>
                  )}
                  
                  {emailStatus === 'sent' && (
                    <p className="mt-4 text-sm text-foreground">
                      A copy of your results has been sent to <strong>{formData.email}</strong>
                    </p>
                  )}
                  
                  {emailStatus === 'error' && (
                    <p className="mt-4 text-sm text-destructive">
                      There was an error sending the email. Please download your PDF report below.
                    </p>
                  )}
                </div>

                <div className="mt-6 flex gap-4 justify-center">
                  <a
                    href="https://www.iriswellness.center/detox-program"
                    className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-button text-lg font-semibold"
                  >
                    Detox Program
                  </a>
                  <a
                    href="https://iriswellness.janeapp.com/"
                    className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-button text-lg font-semibold"
                  >
                    Book Now
                  </a>
                </div>

                <div className="mt-6 bg-card border border-border rounded-lg p-8">
                  <h3 className="text-2xl font-bold text-center text-foreground mb-6">Your Results</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="bg-primary/10 border border-primary rounded-lg p-6 text-center">
                      <p className="text-sm font-medium text-muted-foreground mb-2">Section I</p>
                      <p className="text-sm text-muted-foreground mb-2">Symptoms</p>
                      <p className="text-4xl font-bold text-primary">{calculateSectionTotal()}</p>
                    </div>
                    
                    <div className="bg-secondary/50 border border-primary rounded-lg p-6 text-center">
                      <p className="text-sm font-medium text-muted-foreground mb-2">Section II</p>
                      <p className="text-sm text-muted-foreground mb-2">Risk of Exposure</p>
                      <p className="text-4xl font-bold text-primary">{calculateSectionIITotal()}</p>
                    </div>
                    
                    <div className="bg-accent border-2 border-primary rounded-lg p-6 text-center">
                      <p className="text-sm font-medium text-muted-foreground mb-2">Total Score</p>
                      <p className="text-sm text-muted-foreground mb-2">Sections I + II</p>
                      <p className="text-4xl font-bold text-primary">{calculateSectionTotal() + calculateSectionIITotal()}</p>
                    </div>
                  </div>

                  <div className="text-center">
                    <button
                      onClick={() => {
                        const doc = generatePDF();
                        doc.save(`Toxicity_Report_${formData.name.replace(/\s+/g, '_')}.pdf`);
                      }}
                      className="px-8 py-3 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors font-button text-lg"
                    >
                      Download PDF Report
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </DevLinkProvider>
  );
}



