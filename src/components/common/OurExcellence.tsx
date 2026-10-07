import CountUp from '../../components/ui/ReactBits/CountUp';
import { useInView } from '../../hooks/useInView';

const OurExcellence = () => {
  const { ref, inView } = useInView(0.3);

  const stats = [
    {
      value: 10,
      sideText: '+',
      label: 'Years of Excellence',
    },
    {
      value: 400,
      sideText: '+',
      label: 'Projects Delivered',
    },
    {
      value: 200,
      sideText: '+',
      label: 'Number of Professionals',
    },
    {
      value: 15,
      sideText: '+',
      label: 'Countries Served',
    },
  ];

  return (
    <section
      ref={ref}
      className="bg-gradient-to-b from-[#FAFAFA] to-[#ffffff] pb-2 pt-10"
    >
      <div className="mx-auto w-full px-4">
        <div className="mx-auto max-w-6xl rounded-2xl bg-[#F5F5F5]">
          <div className="shadow-soft rounded-2xl p-4 text-white md:p-8">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-0">
              <div className="col-span-2 flex items-center justify-center text-2xl font-semibold tracking-wide text-black sm:col-span-1">
                Our Excellence
              </div>
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="border-none text-center sm:border-l sm:border-dashed"
                >
                  <div className="mb-2 text-2xl font-bold text-primary md:text-3xl">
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
                  <div className="text-sm leading-tight text-black">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurExcellence;
