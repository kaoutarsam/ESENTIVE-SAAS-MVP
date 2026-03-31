import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { User } from '../hooks/useSupabase';

export const exportToExcel = (users: User[]) => {
  const data = users.map(u => ({
    'Email Utilisateur': u.email,
    'Identifiant Teams': u.teams_user_id || 'N/A',
    'Score de Sécurité': u.score !== null ? u.score : 'Non Évalué',
    'Statut': u.status,
    'Date de Génération': new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeStyle: 'medium' }).format(new Date())
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Utilisateurs');

  XLSX.writeFile(workbook, `Rapport_Esentive_${new Date().toISOString().split('T')[0]}.xlsx`);
};

export const exportToPDF = (users: User[]) => {
  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.text('Rapport de Sécurité Esentive', 14, 22);
  
  doc.setFontSize(12);
  doc.text(`Date du rapport : ${new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long' }).format(new Date())}`, 14, 32);

  // KPIs
  const total = users.length;
  const safe = users.filter((u) => u.status === 'VERT').length;
  const risk = users.filter((u) => u.status === 'ROUGE' || u.status === 'ORANGE').length;
  
  doc.text(`Total Utilisateurs: ${total}`, 14, 45);
  doc.text(`Utilisateurs Sécurisés: ${safe}`, 14, 52);
  doc.text(`Utilisateurs à Risque: ${risk}`, 14, 59);

  // Table
  const tableData = users.map(u => [
    u.email,
    u.score !== null ? u.score.toString() : 'N/A',
    u.status
  ]);

  autoTable(doc, {
    startY: 70,
    head: [['Email', 'Score', 'Statut']],
    body: tableData,
    theme: 'grid',
    headStyles: { fillColor: [13, 13, 13] }
  });

  doc.save(`Rapport_Audit_Esentive_${new Date().toISOString().split('T')[0]}.pdf`);
};
