import workingInfos from '../../../../apis/services/payrollService/howPayrollWorks/workingInfos.json';
import ServicesWorkSection from '../../../../components/shared/sections/services/ServicesWorkSection.tsx';

const HowPayrollWorks = () => {
	return <ServicesWorkSection title="How Our Payroll Process Works" infos={workingInfos} />;
};

export default HowPayrollWorks;
