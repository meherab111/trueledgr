import workingInfos from '../../../../apis/services/payrollService/howPayrollWorks/workingInfos.json';
import ServicesWorkSection from '../../../../components/shared/sections/services/ServicesWorkSection.tsx';

const HowArApWorks = () => {
	return <ServicesWorkSection title="How our AR/AP Process Works" infos={workingInfos} />;
};

export default HowArApWorks;
