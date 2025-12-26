import Button from '../../../../components/shared/button';
import dataInfos from '../../../../apis/services/receivableAndPayable/payableServices/dataInfos.json';

const PayableServices = () => {
	return (
		<section className="bg-dark-blue pb-[38px] md:pb-[108px] max-xl:px-[20px] mb-[20px]">
			<div className="custom-container mx-auto">
				<div className="text-left">
					<h1 className="text-[18px] md:text-[28px] 2xl:text-[36px] font-montserrat capitalize font-semibold pt-[10px] md:pt-[50px] text-white mb-[22px] md:mb-[46px]">
						What is included in the Accounts Payable Services:
					</h1>
				</div>
				<div>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[30px] gap-y-[10px] md:gap-y-[46px] pb-[26px]">
						{dataInfos.map((info, index) => {
							return (
								<div
									key={index}
									className="flex text-left items-center gap-[8px] bg-[#1E446E] border-1 border-[#235893] card-shadow rounded-lg py-[10px] md:py-[14px] px-[14px] md:px-[20px]"
								>
									<div className="flex items-center">
										<img
											src="/images/services/bookkeeping/extra-accurate/arrow-check.png"
											alt="check-icon"
											className="w-[22px] h-auto mr-[8px]"
										/>
									</div>
									<p className="text-[14px] md:text-[16px] text-white font-open-sans font-light max-w-[320px]">
										{info.title}
									</p>
								</div>
							);
						})}
					</div>
					<div className={'flex justify-center w-full mt-1 md:mt-5'}>
						<Button size={'medium'} type={'primary'} className="px-0 md:!px-[58px]">
							<span className="me-2">Book Your Free Call</span>
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
};

export default PayableServices;
