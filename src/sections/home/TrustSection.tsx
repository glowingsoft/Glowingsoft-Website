import CountUp from '../../components/ui/ReactBits/CountUp';
import { useInView } from '../../hooks/useInView';

const TrustSection = () => {
  const { ref, inView } = useInView(0.3);

  const stats = [
    {
      value: 97,
      sideText: '%',
      label: 'Client Retention Growth',
    },
    {
      value: 92,
      sideText: '%',
      label: 'Faster Project Delivery',
    },
    // {
    //   value: 82.3,
    //   sideText: '%',
    //   label: 'Net Promoter Score',
    // },
    {
      value: 10,
      sideText: 'Years',
      label: 'Years Building Financial & Enterprise Software',
    },
  ];

  return (
    <section
      ref={ref}
      className="bg-gradient-to-b from-[#FAFAFA] to-[#ffffff] pb-2 pt-10"
    >
      <div className="mx-auto w-full px-4">
        <div className="mb-7 text-center">
          <p className="text-xl sm:text-2xl">
            Trusted by{' '}
            <span className="font-semibold text-primary">FinTech, Enterprise, and Logistics</span>{' '}
            Leaders Worldwide.
          </p>
        </div>

        <div className="mx-auto max-w-6xl rounded-3xl bg-[#281818]">
          <div className="shadow-soft rounded-2xl p-6 text-white md:p-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="mb-2 text-2xl font-bold md:text-3xl">
                    {inView ? (
                      <CountUp
                        from={0}
                        to={stat.value}
                        separator=","
                        direction="up"
                        duration={1.5}
                        className="count-up-text"
                      />
                    ) : (
                      0
                    )}{' '}
                    {stat?.sideText}
                  </div>
                  <div className="text-sm leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
