import dataInfos from '../../../../apis/services/payrollService/payrollServices/dataInfos.json';
import IncludedServicesSection from '../../../../components/shared/sections/services/IncludedServicesSection.tsx';

const PayrollServices = () => {
	return <IncludedServicesSection title="What is included in the Payroll Services:" infos={dataInfos} />;
};

export default PayrollServices;
